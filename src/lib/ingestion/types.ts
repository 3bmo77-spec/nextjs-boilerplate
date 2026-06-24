/**
 * أنواع خط التجميع الآلي للفرص (Ingestion Pipeline) لمنصة سعي.
 *
 * المبدأ: نجلب الوظائف فقط من مصادر قانونية تتيح واجهات عامة (ATS مثل
 * Greenhouse / Lever، أو خلاصات RSS رسمية)، نُطبّعها إلى نموذج موحّد،
 * نمنع التكرار، نُشغّل فحوصًا آلية (autoFlags)، ثم تدخل جميعها طابور
 * المراجعة البشرية بحالة "pending / under_review" — لا تُنشر ولا تُوسم
 * "موثّقة" إلا بعد اعتماد مشرف بشري.
 *
 * ملاحظة قانونية: لا نكشط LinkedIn أو أي موقع يمنع ذلك في شروط استخدامه.
 */

import type { OpportunityType, Sector } from "@/lib/types";

export type SourceKind = "greenhouse" | "lever";

/** مستوى الثقة الأولي بالمصدر — لا يمنح وسم "موثّق" تلقائيًا أبدًا */
export type SourceTrust = "ats" | "official_feed" | "aggregator" | "unverified";

/** إعداد مصدر تجميع واحد */
export interface SourceConfig {
  /** معرّف فريد، مثل: "gh-gitlab" */
  id: string;
  kind: SourceKind;
  /** الرمز/المُعرّف لدى مزوّد الـ ATS (board token أو company slug) */
  token: string;
  /** بيانات الجهة المعروضة في طابور المراجعة */
  org: { id: string; name: string };
  trust: SourceTrust;
  /** التصنيف الافتراضي إن تعذّر استنتاجه من العنوان */
  defaultSector: Sector;
  defaultType?: OpportunityType;
  /**
   * إبقاء الوظائف التي يحتوي موقعها أحد هذه المفاتيح فقط (تطابق جزئي،
   * غير حسّاس لحالة الأحرف). undefined = بلا تصفية مكانية.
   * مثال للتركيز السعودي: ["saudi", "riyadh", "jeddah", "remote", "السعودية"]
   */
  locationFilter?: string[];
}

/** وظيفة خام بعد الجلب وقبل التطبيع */
export interface RawJob {
  sourceId: string;
  externalId: string;
  title: string;
  /** رابط التقديم المباشر للإعلان (deep link) */
  applyUrl: string;
  location?: string;
  /** وصف نصّي بعد إزالة وسوم HTML */
  description?: string;
  updatedAt?: string; // ISO
}

/** تقرير تشغيلة تجميع */
export interface IngestionReport {
  startedAt: string;
  finishedAt: string;
  durationMs: number;
  sources: {
    id: string;
    kind: SourceKind;
    ok: boolean;
    fetched: number;
    kept: number;
    error?: string;
  }[];
  totalFetched: number;
  newItems: number;
  duplicates: number;
  flaggedItems: number;
  /** عيّنة من العناصر الجديدة للعرض في الاستجابة (مُختصرة) */
  sample: { id: string; title: string; org: string; applyUrl: string; flags: number }[];
}
