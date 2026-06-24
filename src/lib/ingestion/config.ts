import type { SourceConfig } from "./types";

/**
 * سجلّ مصادر التجميع (Source Registry).
 *
 * هذه مصادر ATS عامة قانونية للعرض التقني لخطّ التجميع — تُظهر فرصًا
 * حقيقية بروابط تقديم مباشرة (deep links) تمرّ عبر المراجعة البشرية.
 *
 * لإضافة جهة سعودية: كثير من جهات التوظيف الإقليمية تستخدم Greenhouse أو
 * Lever. أضِف سطرًا هنا بالـ board token الخاص بها، واضبط `locationFilter`
 * لإبقاء وظائف السعودية/عن بُعد فقط عند الحاجة. للجهات الحكومية يُفضّل
 * خلاصات رسمية (جدارة/طاقات/تمهير) عند توفّرها كمصدر رسمي.
 *
 * تنبيه: الأسماء أدناه هي أسماء الشركات الحقيقية لمصادرها، ولا تمثّل أي
 * ارتباط رسمي بمنصة سعي. تدخل جميعها كـ "under_review" بانتظار مشرف بشري.
 */
export const sources: SourceConfig[] = [
  {
    id: "gh-gitlab",
    kind: "greenhouse",
    token: "gitlab",
    org: { id: "ext-gitlab", name: "GitLab" },
    trust: "ats",
    defaultSector: "technology",
    // مثال على التصفية المكانية — مفعّل لإبقاء الأدوار المتاحة عن بُعد فقط
    locationFilter: ["remote", "saudi", "riyadh", "jeddah", "السعودية", "الرياض"],
  },
  {
    id: "gh-figma",
    kind: "greenhouse",
    token: "figma",
    org: { id: "ext-figma", name: "Figma" },
    trust: "ats",
    defaultSector: "technology",
    locationFilter: ["remote", "saudi", "riyadh", "jeddah", "السعودية"],
  },
  {
    id: "gh-databricks",
    kind: "greenhouse",
    token: "databricks",
    org: { id: "ext-databricks", name: "Databricks" },
    trust: "ats",
    defaultSector: "technology",
    locationFilter: ["remote", "saudi", "riyadh", "jeddah", "السعودية"],
  },
];
