import type { RawJob } from "./types";
import { looksSenior } from "./classify";

/** كلمات تدلّ على احتيال محتمل (طلب رسوم/مدفوعات) */
const SCAM = /\b(registration fee|processing fee|pay\s|payment required|deposit|wire transfer|western union)\b|رسوم|ادفع|حوّ?ل مبلغ|تحويل بنكي|عربون/i;

/**
 * فحوص آلية على الوظيفة الواردة. لا تعني الرفض تلقائيًا — هي تنبيهات
 * تساعد المشرف البشري على اتخاذ القرار. (متطلّب: عدم ظهور وظائف مزيّفة
 * كأنها موثّقة، والتقديم عبر روابط رسمية مباشرة.)
 */
export function computeAutoFlags(job: RawJob): string[] {
  const flags: string[] = [];

  // 1) رابط التقديم المباشر
  if (!job.applyUrl || !/^https?:\/\//i.test(job.applyUrl)) {
    flags.push("رابط تقديم مباشر مفقود أو غير صالح");
  } else {
    try {
      const u = new URL(job.applyUrl);
      const path = u.pathname.replace(/\/+$/, "");
      if (path === "" || path === "/") {
        flags.push("الرابط يبدو صفحة رئيسية لا صفحة تقديم مباشرة — تحقّق");
      }
    } catch {
      flags.push("تعذّر تحليل رابط التقديم");
    }
  }

  // 2) ملاءمة حديثي التخرّج
  if (looksSenior(job.title)) {
    flags.push("الدور يبدو لذوي الخبرة (قد لا يناسب حديثي التخرّج)");
  }

  // 3) مؤشرات احتيال
  const haystack = `${job.title}\n${job.description ?? ""}`;
  if (SCAM.test(haystack)) {
    flags.push("صياغة مشبوهة: ذكر رسوم/مدفوعات — يُنصح بالتحقّق الدقيق");
  }

  // 4) كفاية الوصف
  if ((job.description ?? "").length < 120) {
    flags.push("وصف الوظيفة قصير جدًا — يحتاج تحقّقًا من المصدر");
  }

  // 5) الموقع
  if (!job.location) {
    flags.push("موقع العمل غير محدّد في المصدر");
  }

  // 6) موعد الإغلاق (واجهات ATS غالبًا لا توفّره)
  flags.push("لا يوجد موعد إغلاق معلن من المصدر — يُحدَّد تقديريًا");

  return flags;
}
