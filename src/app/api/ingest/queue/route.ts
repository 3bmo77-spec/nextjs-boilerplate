import { NextResponse } from "next/server";
import { loadIngested } from "@/lib/ingestion/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * يعيد سجلّات المراجعة المُجمّعة آليًا (قيد المراجعة) لتُدمج في لوحة
 * الإشراف /admin/review مع السجلّات التجريبية الثابتة.
 */
export async function GET() {
  const items = await loadIngested();
  return NextResponse.json({ items });
}
