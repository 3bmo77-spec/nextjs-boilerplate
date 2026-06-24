import type { RawJob, SourceConfig } from "../types";
import { stripHtml } from "../classify";

/**
 * مُحوّل Greenhouse — واجهة عامة قانونية.
 * https://boards-api.greenhouse.io/v1/boards/{token}/jobs?content=true
 *
 * يعيد كل وظيفة مع `absolute_url` وهو رابط صفحة الإعلان/التقديم المباشر
 * (deep link) — وهذا بالضبط ما يحتاجه زر "قدّم الآن".
 */

interface GhJob {
  id: number;
  title: string;
  updated_at?: string;
  absolute_url: string;
  location?: { name?: string };
  content?: string; // HTML (يحتاج ?content=true)
}

export async function fetchGreenhouse(cfg: SourceConfig): Promise<RawJob[]> {
  const url = `https://boards-api.greenhouse.io/v1/boards/${encodeURIComponent(
    cfg.token
  )}/jobs?content=true`;

  const res = await fetch(url, {
    headers: { "User-Agent": "SaeeBot/1.0 (+job-ingestion)", Accept: "application/json" },
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Greenhouse "${cfg.token}": HTTP ${res.status}`);
  }

  const data = (await res.json()) as { jobs?: GhJob[] };
  const jobs = Array.isArray(data.jobs) ? data.jobs : [];

  return jobs
    .filter((j) => j && j.absolute_url && j.title)
    .map((j) => ({
      sourceId: cfg.id,
      externalId: String(j.id),
      title: j.title.trim(),
      applyUrl: j.absolute_url,
      location: j.location?.name?.trim(),
      description: stripHtml(j.content),
      updatedAt: j.updated_at,
    }));
}
