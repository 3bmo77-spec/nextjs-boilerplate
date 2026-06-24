import type {
  OpportunityType,
  ModerationStatus,
  VerificationStatus,
} from "@/lib/types";

/**
 * طلبات نشر الفرص (Submissions) — تمثّل ما تُرسله جهات التوظيف
 * وتنتظر مراجعة المشرف. تغطّي جميع حالات المراجعة لعرض دورة العمل.
 *
 * في الإنتاج: جدول مستقل يرتبط بجهة التوظيف، ويتحوّل المعتمد منه
 * إلى فرصة منشورة في جدول الفرص.
 */
export interface Submission {
  id: string;
  title: string;
  organizationId: string;
  type: OpportunityType;
  city: string;
  submittedBy: string;
  submittedAt: string;
  deadline: string;
  moderation: ModerationStatus;
  verification: VerificationStatus;
  summary: string;
  sourceUrl?: string;
  /** ملاحظات فحص آلي تساعد المشرف (لا تعني الرفض تلقائيًا) */
  autoFlags: string[];
  /** ملاحظة المشرف الأخيرة إن وُجدت */
  reviewerNote?: string;

  /* حقول التجميع الآلي (Ingestion) — تظهر فقط للفرص الواردة من مصادر خارجية */
  /** رابط التقديم المباشر للإعلان (deep link) */
  applyUrl?: string;
  /** اسم الجهة عندما لا يوجد سجل جهة محلي مطابق */
  orgName?: string;
  /** وصف مصدر التجميع، مثل: "Greenhouse · GitLab" */
  sourceName?: string;
  /** بصمة لمنع التكرار (org|title|applyUrl) */
  fingerprint?: string;
  /** يميّز العناصر القادمة من خط التجميع الآلي */
  ingested?: boolean;
}

export const submissions: Submission[] = [
  {
    id: "sub-elm-coop",
    title: "تدريب تعاوني — تطوير برمجيات",
    organizationId: "org-elm",
    type: "training",
    city: "الرياض",
    submittedBy: "سعود الحربي",
    submittedAt: "2026-06-22",
    deadline: "2026-07-30",
    moderation: "pending",
    verification: "under_review",
    summary:
      "تدريب تعاوني لطلاب علوم الحاسب لمدة فصل دراسي ضمن فرق تطوير المنتجات الرقمية.",
    sourceUrl: "https://www.elm.sa/careers",
    autoFlags: [],
  },
  {
    id: "sub-elm-grad",
    title: "برنامج تطوير الخريجين — تحليل بيانات",
    organizationId: "org-elm",
    type: "graduate_program",
    city: "الرياض",
    submittedBy: "سعود الحربي",
    submittedAt: "2026-06-20",
    deadline: "2026-08-15",
    moderation: "needs_changes",
    verification: "under_review",
    summary:
      "برنامج لمدة 12 شهرًا لحديثي التخرّج في مسار تحليل البيانات وذكاء الأعمال.",
    sourceUrl: "https://www.elm.sa/careers",
    autoFlags: ["لا يوجد وصف كافٍ للمهام", "المكافأة غير محددة"],
    reviewerNote: "يرجى إضافة تفاصيل المهام وتوضيح المكافأة قبل الاعتماد.",
  },
  {
    id: "sub-elm-summer",
    title: "تدريب صيفي — تجربة المستخدم (UX)",
    organizationId: "org-elm",
    type: "training",
    city: "الرياض",
    submittedBy: "سعود الحربي",
    submittedAt: "2026-06-18",
    deadline: "2026-07-10",
    moderation: "approved",
    verification: "recruiter_added",
    summary:
      "تدريب صيفي لمدة 8 أسابيع في فريق تصميم تجربة المستخدم على مشاريع حكومية رقمية.",
    sourceUrl: "https://www.elm.sa/careers",
    autoFlags: [],
    reviewerNote: "معتمد — مصدر رسمي واضح.",
  },
  {
    id: "sub-elm-draft",
    title: "وظيفة حديثي تخرّج — مهندس شبكات",
    organizationId: "org-elm",
    type: "fresh_grad",
    city: "جدة",
    submittedBy: "سعود الحربي",
    submittedAt: "2026-06-23",
    deadline: "2026-08-01",
    moderation: "draft",
    verification: "incomplete",
    summary: "مسودة لم تُرسل بعد — بانتظار إكمال المتطلبات والمستندات.",
    autoFlags: ["الحقول الإلزامية غير مكتملة"],
  },
  {
    id: "sub-acme-suspect",
    title: "وظيفة عن بُعد — دخل مرتفع بدون خبرة",
    organizationId: "org-elm",
    type: "private",
    city: "عن بُعد",
    submittedBy: "جهة غير مُعرّفة",
    submittedAt: "2026-06-21",
    deadline: "2026-06-30",
    moderation: "rejected",
    verification: "incomplete",
    summary:
      "إعلان يَعِد بدخل مرتفع فوري دون متطلبات واضحة — لا يوجد رابط رسمي موثوق.",
    autoFlags: [
      "لا يوجد رابط مصدر رسمي",
      "وعود دخل غير واقعية",
      "اسم الجهة غير مُتحقَّق منه",
    ],
    reviewerNote: "مرفوض — مؤشرات احتيال محتملة وغياب مصدر رسمي.",
  },
  {
    id: "sub-nwc-gov",
    title: "تمهير — أخصائي موارد بشرية",
    organizationId: "org-moenergy",
    type: "tamheer",
    city: "الرياض",
    submittedBy: "إدارة التوظيف",
    submittedAt: "2026-06-19",
    deadline: "2026-07-20",
    moderation: "pending",
    verification: "under_review",
    summary:
      "برنامج تمهير لحديثي التخرّج في إدارة الموارد البشرية لمدة حتى 6 أشهر بمكافأة.",
    sourceUrl: "https://www.taqat.sa",
    autoFlags: [],
  },
];

/** طلبات جهة توظيف محددة */
export function submissionsByOrg(orgId: string): Submission[] {
  return submissions.filter((s) => s.organizationId === orgId);
}

/** طابور المراجعة للمشرف (قيد المراجعة + يحتاج تعديلات) */
export const moderationQueue = submissions.filter(
  (s) => s.moderation === "pending" || s.moderation === "needs_changes"
);
