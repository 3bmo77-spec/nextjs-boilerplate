import { NextResponse } from "next/server";
import { listPublished } from "@/lib/db/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * الفرص المنشورة ديناميكيًا — الناتجة عن اعتماد المشرف لطلبات النشر.
 * تدمجها صفحات الباحث مع الفرص التجريبية الثابتة لعرض التدفّق كاملًا.
 */
export async function GET() {
  const items = await listPublished();
  return NextResponse.json({ items });
}
