import type { Submission } from "@/data/submissions";
import type { IngestionReport, RawJob, SourceConfig } from "./types";
import { sources as defaultSources } from "./config";
import { fetchGreenhouse } from "./sources/greenhouse";
import { fetchLever } from "./sources/lever";
import { normalizeJob, passesLocationFilter } from "./normalize";
import { appendIngested } from "./store";

/** حدّ أقصى للوظائف المأخوذة من كل مصدر في التشغيلة الواحدة
 *  (يُبقي طابور المراجعة البشرية قابلًا للإدارة؛ الدلتا اليومية الفعلية أصغر). */
const DEFAULT_MAX_PER_SOURCE = 20;

async function fetchSource(cfg: SourceConfig): Promise<RawJob[]> {
  switch (cfg.kind) {
    case "greenhouse":
      return fetchGreenhouse(cfg);
    case "lever":
      return fetchLever(cfg);
    default:
      throw new Error(`نوع مصدر غير مدعوم: ${cfg.kind}`);
  }
}

/**
 * منسّق التجميع: يجلب من كل المصادر، يُطبّع، يصفّي مكانيًا، يبني سجلّات
 * مراجعة، يمنع التكرار عبر المخزن، ثم يعيد تقريرًا.
 *
 * كل مصدر يُجلب باستقلال — فشل مصدر لا يُسقط البقية (يُسجَّل في التقرير).
 */
export async function runIngestion(opts?: {
  sourceIds?: string[];
  persist?: boolean;
}): Promise<IngestionReport> {
  const persist = opts?.persist ?? true;
  const selected = opts?.sourceIds
    ? defaultSources.filter((s) => opts.sourceIds!.includes(s.id))
    : defaultSources;

  const startedAt = new Date();
  const reportSources: IngestionReport["sources"] = [];
  const normalized: Submission[] = [];

  for (const cfg of selected) {
    try {
      const raw = await fetchSource(cfg);
      const kept = raw
        .filter((j) => passesLocationFilter(j, cfg))
        // الأحدث تحديثًا أولًا، ثم الاقتصار على الحدّ الأقصى للمصدر
        .sort((a, b) => (b.updatedAt ?? "").localeCompare(a.updatedAt ?? ""))
        .slice(0, DEFAULT_MAX_PER_SOURCE);
      for (const job of kept) normalized.push(normalizeJob(job, cfg));
      reportSources.push({
        id: cfg.id,
        kind: cfg.kind,
        ok: true,
        fetched: raw.length,
        kept: kept.length,
      });
    } catch (err) {
      reportSources.push({
        id: cfg.id,
        kind: cfg.kind,
        ok: false,
        fetched: 0,
        kept: 0,
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  // إزالة التكرار داخل الدفعة نفسها قبل التخزين
  const batchSeen = new Set<string>();
  const batch: Submission[] = [];
  for (const item of normalized) {
    const key = item.fingerprint ?? item.id;
    if (batchSeen.has(key)) continue;
    batchSeen.add(key);
    batch.push(item);
  }

  let added = batch.length;
  let duplicates = 0;
  if (persist) {
    const res = await appendIngested(batch);
    added = res.added;
    duplicates = res.duplicates;
  }

  const finishedAt = new Date();
  const flaggedItems = batch.filter((s) => s.autoFlags.length > 0).length;

  return {
    startedAt: startedAt.toISOString(),
    finishedAt: finishedAt.toISOString(),
    durationMs: finishedAt.getTime() - startedAt.getTime(),
    sources: reportSources,
    totalFetched: reportSources.reduce((n, s) => n + s.fetched, 0),
    newItems: added,
    duplicates,
    flaggedItems,
    sample: batch.slice(0, 8).map((s) => ({
      id: s.id,
      title: s.title,
      org: s.orgName ?? s.organizationId,
      applyUrl: s.applyUrl ?? "",
      flags: s.autoFlags.length,
    })),
  };
}
