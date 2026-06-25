import type { OpportunityType, WorkMode } from "@/lib/types";

/** إزالة وسوم HTML وفكّ الكيانات الشائعة وتطبيع المسافات */
export function stripHtml(html?: string): string {
  if (!html) return "";
  return html
    .replace(/<\s*br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|h[1-6])>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&rsquo;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const SENIOR = /\b(senior|sr\.?|principal|staff|lead|director|head of|manager|vp|chief)\b|مدير|رئيس|قائد/i;
const INTERN = /\b(intern|internship|co-?op|cooperative|trainee|summer)\b|تدريب|متدرّ?ب|صيف/i;
const GRAD_PROGRAM = /\b(graduate program|graduate scheme|grad(uate)? rotational|early careers?|new ?grad)\b|برنامج.*خريج|تطوير الخريج/i;
const TAMHEER = /\btamheer\b|تمهير/i;
const ENTRY = /\b(entry[- ]?level|junior|jr\.?|associate|apprentice|fresh ?grad)\b|مبتدئ|حديث.?التخرّ?ج/i;

/** استنتاج نوع الفرصة من العنوان */
export function classifyType(title: string, fallback: OpportunityType = "private"): OpportunityType {
  const t = title || "";
  if (TAMHEER.test(t)) return "tamheer";
  if (INTERN.test(t)) return "training";
  if (GRAD_PROGRAM.test(t)) return "graduate_program";
  if (ENTRY.test(t)) return "fresh_grad"; // حديثي التخرج / Entry Level مدمجان
  return fallback;
}

/** هل يبدو الدور لذوي الخبرة؟ (مفيد للفحص الآلي) */
export function looksSenior(title: string): boolean {
  return SENIOR.test(title || "");
}

/** نمط العمل من نص الموقع */
export function classifyWorkMode(location?: string): WorkMode {
  const l = (location || "").toLowerCase();
  if (/remote|anywhere|عن ?بُ?عد/.test(l)) return "remote";
  if (/hybrid|هجين/.test(l)) return "hybrid";
  return "onsite";
}

/** استخراج اسم المدينة من نص الموقع */
export function extractCity(location?: string): string {
  if (!location) return "غير محدد";
  const first = location.split(/[,،/|]/)[0]?.trim();
  return first || "غير محدد";
}

/** هل النوع مناسب لحديثي التخرّج؟ */
export function isFreshGradFriendly(type: OpportunityType): boolean {
  return [
    "training",
    "tamheer",
    "graduate_program",
    "fresh_grad",
    "end_with_employment",
  ].includes(type);
}
