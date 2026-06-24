import { NextResponse } from "next/server";
import { runIngestion } from "@/lib/ingestion/run";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

/**
 * نقطة التجميع اليومي. يستدعيها Vercel Cron (انظر vercel.json) أو يدويًا
 * من لوحة الإشراف.
 *
 * الحماية: عند ضبط متغيّر البيئة CRON_SECRET، يجب أن يحمل الطلب الترويسة
 * Authorization: Bearer <CRON_SECRET> (يرسلها Vercel Cron تلقائيًا) أو
 * بارامتر ?secret=. في التطوير بلا CRON_SECRET، النقطة مفتوحة للاختبار.
 */
function authorize(req: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return true; // وضع التطوير
  const auth = req.headers.get("authorization");
  if (auth === `Bearer ${secret}`) return true;
  const url = new URL(req.url);
  return url.searchParams.get("secret") === secret;
}

async function handle(req: Request) {
  if (!authorize(req)) {
    return NextResponse.json({ error: "غير مصرّح" }, { status: 401 });
  }

  try {
    const report = await runIngestion({ persist: true });
    return NextResponse.json({ ok: true, report });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  return handle(req);
}

export async function POST(req: Request) {
  return handle(req);
}
