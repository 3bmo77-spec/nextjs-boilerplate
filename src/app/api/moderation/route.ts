import { NextResponse } from "next/server";
import type { Submission } from "@/data/submissions";
import {
  applyModeration,
  listSubmissions,
  type ModerationDecision,
} from "@/lib/db/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * تسجيل قرار المشرف على طلب نشر، وحفظه في قاعدة البيانات (Supabase أو البديل
 * المحلي). عند الاعتماد تُنشر فرصة مقابلة تظهر للباحثين فورًا.
 *
 * GET  → يعيد الطلبات المخزّنة (المُجمّعة + ما طاله قرار) لدمجها في لوحة الإشراف.
 * POST → يتلقّى { submission, decision } ويطبّق القرار.
 */
export async function GET() {
  const items = await listSubmissions();
  return NextResponse.json({ items });
}

export async function POST(req: Request) {
  let body: { submission?: Submission; decision?: ModerationDecision };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "جسم الطلب غير صالح" }, { status: 400 });
  }

  const { submission, decision } = body;
  if (!submission?.id || !decision?.moderation) {
    return NextResponse.json(
      { error: "submission و decision.moderation مطلوبان" },
      { status: 400 }
    );
  }

  try {
    const result = await applyModeration(submission, decision);
    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : String(err) },
      { status: 500 }
    );
  }
}
