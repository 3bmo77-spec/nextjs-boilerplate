/**
 * مخزن البيانات الموحّد (Submissions + Published Opportunities).
 *
 * خلفيّتان شفّافتان:
 *  - Supabase (PostgREST) عند توفّر الإعدادات — قاعدة بيانات حقيقية.
 *  - ملفات JSON محلية في .data/ كبديل للتطوير دون نشر.
 *
 * كل دوال هذا الملف تعمل على الخادم فقط (تستخدم node:fs و fetch).
 */

import { promises as fs } from "node:fs";
import path from "node:path";
import type { Submission } from "@/data/submissions";
import type { Opportunity } from "@/lib/types";
import { supabaseEnabled, sbSelect, sbUpsert, sbDelete } from "./supabase";
import { publishedIdFor, submissionToOpportunity } from "./publish";

/* أسماء الجداول في Supabase */
const T_SUBMISSIONS = "submissions";
const T_PUBLISHED = "published_opportunities";

/* مسارات الملفات للبديل المحلي */
const DATA_DIR = path.join(process.cwd(), ".data");
const SUBS_FILE = path.join(DATA_DIR, "submissions.json");
const PUB_FILE = path.join(DATA_DIR, "published.json");
/** ملف الإصدار السابق لخط التجميع — يُقرأ كبذرة للترحيل مرة واحدة */
const LEGACY_INGEST_FILE =
  process.env.INGEST_STORE_PATH ||
  path.join(DATA_DIR, "ingested-submissions.json");

/* ----------------------------- أدوات الملفات ----------------------------- */

async function readJson<T>(file: string): Promise<T[]> {
  try {
    const raw = await fs.readFile(file, "utf8");
    const data = JSON.parse(raw);
    return Array.isArray(data) ? (data as T[]) : [];
  } catch {
    return [];
  }
}

async function writeJson(file: string, data: unknown): Promise<boolean> {
  try {
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch {
    return false;
  }
}

/* ----------------------------- تسلسل Supabase ----------------------------- */

function subToRow(sub: Submission) {
  return {
    id: sub.id,
    fingerprint: sub.fingerprint ?? null,
    moderation: sub.moderation,
    ingested: sub.ingested ?? false,
    updated_at: new Date().toISOString(),
    data: sub,
  };
}

function oppToRow(opp: Opportunity, sourceId: string) {
  return {
    id: opp.id,
    source_submission_id: sourceId,
    moderation: opp.moderation,
    published_at: new Date().toISOString(),
    data: opp,
  };
}

/* ------------------------------ الطلبات (Submissions) ------------------------------ */

/** كل الطلبات المخزّنة (المُجمّعة آليًا + ما طاله قرار مشرف) — الأحدث أولًا. */
export async function listSubmissions(): Promise<Submission[]> {
  if (supabaseEnabled()) {
    const rows = await sbSelect<{ data: Submission }>(
      T_SUBMISSIONS,
      "select=data&order=updated_at.desc"
    );
    return rows.map((r) => r.data);
  }
  const stored = await readJson<Submission>(SUBS_FILE);
  if (stored.length > 0) return stored;
  // ترحيل لمرة واحدة من ملف خط التجميع القديم (إن وُجد)
  return readJson<Submission>(LEGACY_INGEST_FILE);
}

/**
 * يدمج طلبات جديدة (من التجميع الآلي) متجاهلًا المكرّر حسب fingerprint/id.
 * يعيد عدد المضاف فعلًا وعدد المكرّرات.
 */
export async function upsertSubmissions(
  incoming: Submission[]
): Promise<{ added: number; duplicates: number }> {
  const existing = await listSubmissions();
  const seen = new Set(existing.map((s) => s.fingerprint ?? s.id));

  let duplicates = 0;
  const fresh: Submission[] = [];
  for (const item of incoming) {
    const key = item.fingerprint ?? item.id;
    if (seen.has(key)) {
      duplicates++;
      continue;
    }
    seen.add(key);
    fresh.push(item);
  }

  if (fresh.length > 0) {
    if (supabaseEnabled()) {
      await sbUpsert(T_SUBMISSIONS, fresh.map(subToRow), "id");
    } else {
      await writeJson(SUBS_FILE, [...fresh, ...existing]);
    }
  }
  return { added: fresh.length, duplicates };
}

/** يحفظ/يحدّث طلبًا واحدًا (يُستخدم عند تسجيل قرار المشرف). */
export async function saveSubmission(sub: Submission): Promise<void> {
  if (supabaseEnabled()) {
    await sbUpsert(T_SUBMISSIONS, [subToRow(sub)], "id");
    return;
  }
  const existing = await readJson<Submission>(SUBS_FILE);
  const idx = existing.findIndex((s) => s.id === sub.id);
  if (idx >= 0) existing[idx] = sub;
  else existing.unshift(sub);
  await writeJson(SUBS_FILE, existing);
}

/* --------------------------- الفرص المنشورة (Published) --------------------------- */

/** الفرص المنشورة ديناميكيًا (الناتجة عن اعتماد المشرف) — الأحدث أولًا. */
export async function listPublished(): Promise<Opportunity[]> {
  if (supabaseEnabled()) {
    const rows = await sbSelect<{ data: Opportunity }>(
      T_PUBLISHED,
      "select=data&order=published_at.desc"
    );
    return rows.map((r) => r.data);
  }
  return readJson<Opportunity>(PUB_FILE);
}

async function publishOpportunity(
  opp: Opportunity,
  sourceId: string
): Promise<void> {
  if (supabaseEnabled()) {
    await sbUpsert(T_PUBLISHED, [oppToRow(opp, sourceId)], "id");
    return;
  }
  const existing = await readJson<Opportunity>(PUB_FILE);
  const idx = existing.findIndex((o) => o.id === opp.id);
  if (idx >= 0) existing[idx] = opp;
  else existing.unshift(opp);
  await writeJson(PUB_FILE, existing);
}

async function unpublish(submissionId: string): Promise<void> {
  const pid = publishedIdFor(submissionId);
  if (supabaseEnabled()) {
    await sbDelete(T_PUBLISHED, `id=eq.${encodeURIComponent(pid)}`);
    return;
  }
  const existing = await readJson<Opportunity>(PUB_FILE);
  await writeJson(
    PUB_FILE,
    existing.filter((o) => o.id !== pid)
  );
}

/* ------------------------------ قرار المراجعة ------------------------------ */

export interface ModerationDecision {
  moderation: Submission["moderation"];
  verification?: Submission["verification"];
  reviewerNote?: string;
  featured?: boolean;
}

/**
 * يطبّق قرار المشرف ويُبقي قاعدة البيانات متّسقة:
 *  - يحفظ الطلب بحالته الجديدة.
 *  - عند الاعتماد: ينشر فرصة مقابلة (أو يحدّثها).
 *  - خلاف ذلك: يُلغي نشر أي فرصة سابقة لهذا الطلب.
 *
 * يعيد ما إذا أصبحت الفرصة منشورة الآن.
 */
export async function applyModeration(
  submission: Submission,
  decision: ModerationDecision
): Promise<{ published: boolean }> {
  const merged: Submission & { featured?: boolean } = {
    ...submission,
    moderation: decision.moderation,
    verification: decision.verification ?? submission.verification,
    reviewerNote: decision.reviewerNote ?? submission.reviewerNote,
    featured: decision.featured ?? (submission as { featured?: boolean }).featured,
  };

  await saveSubmission(merged);

  if (merged.moderation === "approved") {
    await publishOpportunity(submissionToOpportunity(merged), merged.id);
    return { published: true };
  }

  await unpublish(merged.id);
  return { published: false };
}
