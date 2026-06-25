import type {
  Notification,
  Application,
  SavedOpportunity,
} from "@/lib/types";

/**
 * إشعارات إرشادية عامة (إعلانات منصّة) — لا تفترض أي نشاط للمستخدم.
 * تقديماته ومحفوظاته تبدأ فارغة ويملؤها بنفسه.
 */
export const notifications: Notification[] = [
  {
    id: "n1",
    type: "new_match",
    title: "فرص جديدة أُضيفت",
    body: "أُضيفت فرص تدريب تعاوني جديدة في الجهات الصناعية. استعرضها الآن.",
    createdAt: "2026-06-23",
    read: false,
    opportunityId: "opp-sabic-coop",
  },
  {
    id: "n2",
    type: "deadline",
    title: "موعد تقديم يقترب",
    body: "اقترب موعد إغلاق وظيفة مطوّر البرمجيات لحديثي التخرج في علم.",
    createdAt: "2026-06-23",
    read: false,
    opportunityId: "opp-elm-freshgrad",
  },
  {
    id: "n3",
    type: "graduate_program",
    title: "برنامج خريجين يُعلن قريبًا",
    body: "تابع إعلان برنامج رواد stc لتطوير الخريجين عبر بوابة الجهة الرسمية.",
    createdAt: "2026-06-22",
    read: false,
    opportunityId: "opp-stc-grad",
  },
  {
    id: "n4",
    type: "cv_update",
    title: "حسّن فرصك",
    body: "أكمل ملفك وأضف مستوى اللغة الإنجليزية لرفع دقّة المطابقة.",
    createdAt: "2026-06-21",
    read: true,
  },
  {
    id: "n5",
    type: "military",
    title: "قبول الكليات العسكرية — قريبًا",
    body: "قبول الكليات العسكرية يُعلن سنويًا عبر بوابة القبول والتجنيد الموحّدة.",
    createdAt: "2026-06-20",
    read: true,
    opportunityId: "opp-mod-kamc",
  },
];

/**
 * تقديمات المستخدم — تبدأ فارغة (لا نفترض أنه قدّم على شيء).
 * تُملأ من نشاطه الفعلي في الإنتاج.
 */
export const applications: Application[] = [];

/** فرص محفوظة — تبدأ فارغة ويحفظها المستخدم بنفسه */
export const savedOpportunities: SavedOpportunity[] = [];
