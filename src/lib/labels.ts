/**
 * خرائط الترجمة العربية للتصنيفات الثابتة + ألوان الحالات.
 * مصدر واحد موثوق لكل النصوص الظاهرة في الواجهة.
 */
import type {
  OpportunityType,
  Sector,
  DegreeLevel,
  WorkMode,
  VerificationStatus,
  ModerationStatus,
  ApplicationStatus,
  MatchLabel,
  CriterionStatus,
  LanguageLevel,
  NotificationType,
} from "./types";

export const opportunityTypeLabels: Record<OpportunityType, string> = {
  training: "تدريب تعاوني/صيفي",
  tamheer: "تمهير",
  graduate_program: "برنامج تطوير الخريجين",
  fresh_grad: "وظيفة حديث تخرج",
  entry_level: "وظيفة Entry Level",
  end_with_employment: "برنامج منتهٍ بالتوظيف",
  military_college: "كلية عسكرية",
  military_job: "وظيفة عسكرية",
  government: "وظيفة حكومية",
  semi_government: "وظيفة شبه حكومية",
  private: "وظيفة قطاع خاص",
};

export const sectorLabels: Record<Sector, string> = {
  energy: "الطاقة",
  petrochemicals: "البتروكيماويات",
  technology: "التقنية",
  banking: "البنوك",
  consulting: "الاستشارات",
  healthcare: "الصحة",
  defense: "الدفاع",
  aviation: "الطيران",
  government: "الحكومة",
  semi_government: "شبه حكومي",
  pif: "شركات صندوق الاستثمارات العامة",
  education: "التعليم",
  industry: "الصناعة",
  logistics: "الخدمات اللوجستية",
};

export const degreeLevelLabels: Record<DegreeLevel, string> = {
  high_school: "ثانوية عامة",
  diploma: "دبلوم",
  bachelor: "بكالوريوس",
  master: "ماجستير",
  phd: "دكتوراه",
};

export const workModeLabels: Record<WorkMode, string> = {
  onsite: "حضوري",
  remote: "عن بُعد",
  hybrid: "هجين",
};

export const languageLevelLabels: Record<LanguageLevel, string> = {
  none: "لا يوجد",
  basic: "مبتدئ",
  intermediate: "متوسط",
  advanced: "متقدم",
  native: "اللغة الأم",
};

export const verificationLabels: Record<VerificationStatus, string> = {
  verified_source: "موثّق من المصدر",
  recruiter_added: "مضاف بواسطة جهة التوظيف",
  under_review: "قيد المراجعة",
  official_feed: "منقول من مصدر رسمي",
  incomplete: "غير مكتمل التحقق",
};

export const moderationLabels: Record<ModerationStatus, string> = {
  draft: "مسودة",
  pending: "قيد المراجعة",
  approved: "معتمد",
  rejected: "مرفوض",
  needs_changes: "يحتاج تعديلات",
};

export const applicationStatusLabels: Record<ApplicationStatus, string> = {
  saved: "محفوظة",
  applied: "تم التقديم",
  interview: "مقابلة",
  waiting: "بانتظار الرد",
  accepted: "مقبول",
  rejected: "مرفوض",
  deadline_missed: "فات الموعد",
};

export const matchLabelText: Record<MatchLabel, string> = {
  excellent: "مناسب جدًا",
  good: "مناسب",
  minor_gaps: "يحتاج تعديلات بسيطة",
  not_suitable: "غير مناسب",
};

export const criterionStatusLabels: Record<CriterionStatus, string> = {
  match: "مطابق",
  partial: "مطابق جزئيًا",
  missing: "ناقص",
  mismatch: "غير مطابق",
};

export const notificationTypeLabels: Record<NotificationType, string> = {
  new_match: "فرصة جديدة مطابقة",
  deadline: "موعد يقترب",
  cv_update: "تحديث السيرة",
  graduate_program: "برنامج خريجين",
  military: "تقديم عسكري",
  status_change: "تغيّر حالة التقديم",
  recruiter_message: "رسالة من جهة توظيف",
};

/* ------- ألوان الحالات (أصناف Tailwind) ------- */

export const matchLabelStyles: Record<MatchLabel, string> = {
  excellent: "bg-brand-600 text-white",
  good: "bg-brand-100 text-brand-800 ring-1 ring-brand-200",
  minor_gaps: "bg-gold-100 text-gold-700 ring-1 ring-gold-200",
  not_suitable: "bg-sand-200 text-ink-muted ring-1 ring-border",
};

export const criterionStatusStyles: Record<
  CriterionStatus,
  { dot: string; text: string; bg: string }
> = {
  match: { dot: "bg-success", text: "text-success", bg: "bg-success/10" },
  partial: { dot: "bg-warning", text: "text-gold-700", bg: "bg-gold-100" },
  missing: { dot: "bg-info", text: "text-info", bg: "bg-info/10" },
  mismatch: { dot: "bg-danger", text: "text-danger", bg: "bg-danger/10" },
};

export const applicationStatusStyles: Record<ApplicationStatus, string> = {
  saved: "bg-sand-200 text-ink-soft",
  applied: "bg-brand-100 text-brand-800",
  interview: "bg-gold-100 text-gold-700",
  waiting: "bg-info/10 text-info",
  accepted: "bg-success/15 text-success",
  rejected: "bg-danger/10 text-danger",
  deadline_missed: "bg-sand-200 text-ink-muted",
};

export const verificationStyles: Record<
  VerificationStatus,
  { className: string; tone: "trusted" | "neutral" | "pending" }
> = {
  verified_source: {
    className: "bg-brand-600 text-white",
    tone: "trusted",
  },
  official_feed: {
    className: "bg-brand-100 text-brand-800 ring-1 ring-brand-200",
    tone: "trusted",
  },
  recruiter_added: {
    className: "bg-gold-100 text-gold-700 ring-1 ring-gold-200",
    tone: "neutral",
  },
  under_review: {
    className: "bg-info/10 text-info ring-1 ring-info/20",
    tone: "pending",
  },
  incomplete: {
    className: "bg-sand-200 text-ink-muted ring-1 ring-border",
    tone: "pending",
  },
};
