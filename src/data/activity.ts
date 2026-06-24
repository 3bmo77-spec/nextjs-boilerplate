import type {
  Notification,
  Application,
  SavedOpportunity,
} from "@/lib/types";

/** إشعارات تجريبية */
export const notifications: Notification[] = [
  {
    id: "n1",
    type: "new_match",
    title: "فرصة جديدة مطابقة لك",
    body: "تدريب تعاوني — هندسة كيميائية في سابك يطابق ملفك بنسبة 92%.",
    createdAt: "2026-06-23",
    read: false,
    opportunityId: "opp-sabic-coop",
  },
  {
    id: "n2",
    type: "deadline",
    title: "موعد التقديم يقترب",
    body: "يتبقى 5 أيام على إغلاق التدريب الصيفي في أرامكو.",
    createdAt: "2026-06-23",
    read: false,
    opportunityId: "opp-aramco-summer",
  },
  {
    id: "n3",
    type: "graduate_program",
    title: "برنامج خريجين مفتوح الآن",
    body: "فُتح التقديم على برنامج رواد stc لتطوير الخريجين.",
    createdAt: "2026-06-22",
    read: false,
    opportunityId: "opp-stc-grad",
  },
  {
    id: "n4",
    type: "cv_update",
    title: "حسّن فرصك",
    body: "أضف مستوى اللغة الإنجليزية لرفع نسبة المطابقة في 6 فرص.",
    createdAt: "2026-06-21",
    read: true,
  },
  {
    id: "n5",
    type: "military",
    title: "فتح القبول في الكلية الحربية",
    body: "بدأ التقديم على دفعة 2026 — تحقق من الشروط والمستندات.",
    createdAt: "2026-06-20",
    read: true,
    opportunityId: "opp-mod-college",
  },
  {
    id: "n6",
    type: "status_change",
    title: "تحديث حالة تقديمك",
    body: "تم نقل تقديمك على برنامج البنك الأهلي إلى مرحلة «بانتظار الرد».",
    createdAt: "2026-06-19",
    read: true,
    opportunityId: "opp-snb-grad",
  },
];

/** تقديمات تجريبية بحالات مختلفة لعرض متتبّع الحالة */
export const applications: Application[] = [
  {
    id: "a1",
    opportunityId: "opp-snb-grad",
    status: "waiting",
    updatedAt: "2026-06-19",
    note: "قدّمت عبر بوابة البنك بانتظار فرز السير الذاتية.",
  },
  {
    id: "a2",
    opportunityId: "opp-elm-freshgrad",
    status: "interview",
    updatedAt: "2026-06-18",
    note: "مقابلة فنية يوم الأحد القادم.",
  },
  {
    id: "a3",
    opportunityId: "opp-sdaia-tamheer",
    status: "applied",
    updatedAt: "2026-06-17",
  },
  {
    id: "a4",
    opportunityId: "opp-rajhi-tawteen",
    status: "accepted",
    updatedAt: "2026-06-15",
    note: "تم القبول — تبدأ الدفعة الشهر القادم.",
  },
  {
    id: "a5",
    opportunityId: "opp-tadawul-entry",
    status: "rejected",
    updatedAt: "2026-06-10",
    note: "تتطلب سنة خبرة — أعد المحاولة بعد التدريب.",
  },
];

/** فرص محفوظة تجريبية */
export const savedOpportunities: SavedOpportunity[] = [
  { opportunityId: "opp-sabic-coop", savedAt: "2026-06-22" },
  { opportunityId: "opp-aramco-summer", savedAt: "2026-06-21" },
  { opportunityId: "opp-stc-grad", savedAt: "2026-06-20" },
  { opportunityId: "opp-neom-coop", savedAt: "2026-06-19" },
];
