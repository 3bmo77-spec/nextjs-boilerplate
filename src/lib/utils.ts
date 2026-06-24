/** أدوات مساعدة عامة */

/** دمج أصناف Tailwind بشكل شرطي (بديل خفيف عن clsx) */
export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}

/** تنسيق التاريخ بالعربية (تقويم ميلادي بأرقام عربية) */
export function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("ar-SA-u-ca-gregory", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

/** عدد الأيام المتبقية حتى الموعد النهائي */
export function daysUntil(iso: string): number {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(iso);
  target.setHours(0, 0, 0, 0);
  const diff = target.getTime() - now.getTime();
  return Math.round(diff / (1000 * 60 * 60 * 24));
}

/** نص الموعد النهائي بصيغة ودّية */
export function deadlineText(iso: string): string {
  const d = daysUntil(iso);
  if (d < 0) return "انتهى التقديم";
  if (d === 0) return "ينتهي اليوم";
  if (d === 1) return "ينتهي غدًا";
  if (d <= 7) return `يتبقى ${d} أيام`;
  return `يتبقى ${d} يومًا`;
}

/** تنسيق الأرقام بفواصل عربية */
export function formatNumber(n: number): string {
  return new Intl.NumberFormat("ar-SA").format(n);
}

/** تحويل المعدل إلى نسبة مئوية بصرف النظر عن المقياس */
export function gpaPercent(gpa: number, scale: 4 | 5): number {
  return Math.round((gpa / scale) * 100);
}

/** اختصار نص طويل */
export function truncate(text: string, max: number): string {
  return text.length > max ? text.slice(0, max).trim() + "…" : text;
}
