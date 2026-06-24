import type { RawJob, SourceConfig } from "../types";
import { stripHtml } from "../classify";

/**
 * مُحوّل Lever — واجهة عامة قانونية.
 * https://api.lever.co/v0/postings/{company}?mode=json
 *
 * يعيد كل وظيفة مع `hostedUrl`/`applyUrl` وهو رابط الإعلان/التقديم المباشر.
 * يتعامل بسلاسة مع المصادر غير الموجودة (404) فيرمي خطأً يلتقطه المنسّق.
 */

interface LeverPosting {
  id: string;
  text: string;
  hostedUrl?: string;
  applyUrl?: string;
  createdAt?: number;
  categories?: { location?: string };
  descriptionPlain?: string;
  description?: string;
}

export async function fetchLever(cfg: SourceConfig): Promise<RawJob[]> {
  const url = `https://api.lever.co/v0/postings/${encodeURIComponent(cfg.token)}?mode=json`;

  const res = await fetch(url, {
    headers: { "User-Agent": "SaeeBot/1.0 (+job-ingestion)", Accept: "application/json" },
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`Lever "${cfg.token}": HTTP ${res.status}`);
  }

  const data = (await res.json()) as LeverPosting[];
  const postings = Array.isArray(data) ? data : [];

  return postings
    .filter((p) => p && (p.applyUrl || p.hostedUrl) && p.text)
    .map((p) => ({
      sourceId: cfg.id,
      externalId: String(p.id),
      title: p.text.trim(),
      applyUrl: (p.applyUrl || p.hostedUrl)!,
      location: p.categories?.location?.trim(),
      description: p.descriptionPlain
        ? p.descriptionPlain.trim()
        : stripHtml(p.description),
      updatedAt: p.createdAt ? new Date(p.createdAt).toISOString() : undefined,
    }));
}
