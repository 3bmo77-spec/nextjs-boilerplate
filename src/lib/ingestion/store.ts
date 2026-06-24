/**
 * مخزن العناصر المُجمّعة — واجهة رقيقة فوق مخزن البيانات الموحّد
 * (src/lib/db/store.ts) الذي يكتب إلى Supabase عند توفّره، أو إلى ملفات
 * محلية في .data/ كبديل للتطوير.
 *
 * أُبقيت أسماء الدوال (loadIngested/appendIngested) للتوافق مع منسّق
 * التجميع (run.ts) ونقطة الطابور (/api/ingest/queue).
 */

import type { Submission } from "@/data/submissions";
import { listSubmissions, upsertSubmissions } from "@/lib/db/store";

export async function loadIngested(): Promise<Submission[]> {
  return listSubmissions();
}

/**
 * يدمج عناصر جديدة في المخزن متجاهلًا المكرّر (حسب fingerprint/id).
 * يعيد عدد العناصر المضافة فعلًا وعدد المكرّرات.
 */
export async function appendIngested(
  incoming: Submission[]
): Promise<{ added: number; duplicates: number; persisted: boolean }> {
  const { added, duplicates } = await upsertSubmissions(incoming);
  return { added, duplicates, persisted: true };
}
