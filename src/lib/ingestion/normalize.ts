import type { Submission } from "@/data/submissions";
import type { RawJob, SourceConfig } from "./types";
import { classifyType, extractCity } from "./classify";
import { computeAutoFlags } from "./autoflags";
import { fingerprint } from "./dedupe";

const kindLabel: Record<SourceConfig["kind"], string> = {
  greenhouse: "Greenhouse",
  lever: "Lever",
};

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

/** موعد إغلاق تقديري (+30 يومًا) لأن واجهات ATS غالبًا لا توفّر موعدًا */
function estimatedDeadline(): string {
  const d = new Date();
  d.setDate(d.getDate() + 30);
  return d.toISOString().slice(0, 10);
}

function summarize(text: string, title: string): string {
  const clean = (text || "").replace(/\s+/g, " ").trim();
  if (!clean) return `فرصة "${title}" — الوصف غير متوفّر من المصدر، يُراجع يدويًا.`;
  return clean.length > 180 ? clean.slice(0, 177).trimEnd() + "…" : clean;
}

/**
 * تطبيع وظيفة خام إلى سجلّ مراجعة (Submission).
 *
 * النتيجة دائمًا: moderation = "pending"، verification = "under_review".
 * لا تُنشر ولا تُوسم "موثّقة" إلا بعد اعتماد مشرف بشري — التزامًا بقواعد
 * المنصّة (لا وظائف مزيّفة تظهر كموثّقة).
 */
export function normalizeJob(job: RawJob, cfg: SourceConfig): Submission {
  const type = classifyType(job.title, cfg.defaultType ?? "private");
  const fp = fingerprint(cfg.org.id, job);

  return {
    id: `ing-${fp}`,
    title: job.title,
    organizationId: cfg.org.id,
    orgName: cfg.org.name,
    sourceName: `${kindLabel[cfg.kind]} · ${cfg.org.name}`,
    type,
    city: extractCity(job.location),
    submittedBy: "تجميع آلي (ATS)",
    submittedAt: todayIso(),
    deadline: estimatedDeadline(),
    moderation: "pending",
    verification: "under_review",
    summary: summarize(job.description ?? "", job.title),
    sourceUrl: job.applyUrl,
    applyUrl: job.applyUrl,
    autoFlags: computeAutoFlags(job),
    fingerprint: fp,
    ingested: true,
  };
}

/** تطبيق التصفية المكانية للمصدر (إن وُجدت) */
export function passesLocationFilter(job: RawJob, cfg: SourceConfig): boolean {
  if (!cfg.locationFilter || cfg.locationFilter.length === 0) return true;
  const loc = (job.location ?? "").toLowerCase();
  if (!loc) return false;
  return cfg.locationFilter.some((k) => loc.includes(k.toLowerCase()));
}
