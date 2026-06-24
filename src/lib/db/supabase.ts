/**
 * طبقة وصول إلى Supabase عبر واجهة PostgREST مباشرةً (بدون حزمة SDK).
 *
 * نستخدم `fetch` فقط — يحافظ على فلسفة المشروع (صفر اعتماديات وقت التشغيل)،
 * ويعمل في بيئات serverless دون تثبيت، ويُبنى دون اتصال بالإنترنت.
 *
 * التفعيل: عند ضبط SUPABASE_URL و SUPABASE_SERVICE_ROLE_KEY في البيئة،
 * تُستخدم قاعدة البيانات الحقيقية. وإلا يعود المخزن إلى ملفات محلية في .data/
 * (انظر store.ts) لتجربة التدفّق كاملًا محليًا دون نشر.
 *
 * مفتاح service_role يتجاوز RLS ويُستخدم على الخادم فقط — لا يُعرض للعميل أبدًا.
 */

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

/** هل إعدادات Supabase متوفّرة؟ */
export function supabaseEnabled(): boolean {
  return Boolean(SUPABASE_URL && SERVICE_KEY);
}

function restUrl(table: string, query = ""): string {
  const base = `${SUPABASE_URL!.replace(/\/$/, "")}/rest/v1/${table}`;
  return query ? `${base}?${query}` : base;
}

function headers(extra?: Record<string, string>): Record<string, string> {
  return {
    apikey: SERVICE_KEY!,
    Authorization: `Bearer ${SERVICE_KEY!}`,
    "Content-Type": "application/json",
    ...extra,
  };
}

async function ensureOk(res: Response, op: string): Promise<void> {
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Supabase ${op} فشل (${res.status}): ${body}`);
  }
}

/** SELECT — يعيد صفوفًا حسب استعلام PostgREST (مثل: "select=data&order=updated_at.desc") */
export async function sbSelect<T>(table: string, query = ""): Promise<T[]> {
  const res = await fetch(restUrl(table, query), {
    headers: headers(),
    cache: "no-store",
  });
  await ensureOk(res, `select ${table}`);
  return (await res.json()) as T[];
}

/** UPSERT — يدمج المكرّر حسب عمود التعارض (on_conflict) */
export async function sbUpsert(
  table: string,
  rows: unknown[],
  onConflict = "id"
): Promise<void> {
  if (rows.length === 0) return;
  const res = await fetch(restUrl(table, `on_conflict=${onConflict}`), {
    method: "POST",
    headers: headers({ Prefer: "resolution=merge-duplicates,return=minimal" }),
    body: JSON.stringify(rows),
  });
  await ensureOk(res, `upsert ${table}`);
}

/** DELETE — يحذف الصفوف المطابقة لاستعلام PostgREST (مثل: "id=eq.pub-123") */
export async function sbDelete(table: string, match: string): Promise<void> {
  const res = await fetch(restUrl(table, match), {
    method: "DELETE",
    headers: headers({ Prefer: "return=minimal" }),
  });
  await ensureOk(res, `delete ${table}`);
}
