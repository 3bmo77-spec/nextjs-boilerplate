/**
 * التسميات الإنجليزية المقابلة لخرائط labels.ts العربية + خطّاف useLabels()
 * الذي يُرجع الخريطة المناسبة للّغة الحالية. المكوّنات العميلة تستدعي
 * useLabels() بدل الاستيراد المباشر من labels.ts لتحصل على ترجمة فورية.
 */
import {
  opportunityTypeLabels,
  sectorLabels,
  degreeLevelLabels,
  workModeLabels,
  languageLevelLabels,
  verificationLabels,
  moderationLabels,
  applicationStatusLabels,
  matchLabelText,
  criterionStatusLabels,
  notificationTypeLabels,
} from "@/lib/labels";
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
} from "@/lib/types";
import { useLocale } from "./locale";

export const opportunityTypeLabelsEn: Record<OpportunityType, string> = {
  training: "Co-op / Summer Training",
  tamheer: "Tamheer",
  graduate_program: "Graduate Development Program",
  fresh_grad: "Fresh Graduate Role",
  entry_level: "Entry Level Role",
  end_with_employment: "Employment-Track Program",
  military_college: "Military College",
  military_job: "Military Role",
  government: "Government Role",
  semi_government: "Semi-Government Role",
  private: "Private Sector Role",
};

export const sectorLabelsEn: Record<Sector, string> = {
  energy: "Energy",
  petrochemicals: "Petrochemicals",
  technology: "Technology",
  banking: "Banking",
  consulting: "Consulting",
  healthcare: "Healthcare",
  defense: "Defense",
  aviation: "Aviation",
  government: "Government",
  semi_government: "Semi-Government",
  pif: "PIF Companies",
  education: "Education",
  industry: "Industry",
  logistics: "Logistics",
};

export const degreeLevelLabelsEn: Record<DegreeLevel, string> = {
  high_school: "High School",
  diploma: "Diploma",
  bachelor: "Bachelor's",
  master: "Master's",
  phd: "PhD",
};

export const workModeLabelsEn: Record<WorkMode, string> = {
  onsite: "On-site",
  remote: "Remote",
  hybrid: "Hybrid",
};

export const languageLevelLabelsEn: Record<LanguageLevel, string> = {
  none: "None",
  basic: "Basic",
  intermediate: "Intermediate",
  advanced: "Advanced",
  native: "Native",
};

export const verificationLabelsEn: Record<VerificationStatus, string> = {
  verified_source: "Verified from source",
  recruiter_added: "Added by recruiter",
  under_review: "Under review",
  official_feed: "From official feed",
  incomplete: "Verification incomplete",
};

export const moderationLabelsEn: Record<ModerationStatus, string> = {
  draft: "Draft",
  pending: "Pending review",
  approved: "Approved",
  rejected: "Rejected",
  needs_changes: "Needs changes",
};

export const applicationStatusLabelsEn: Record<ApplicationStatus, string> = {
  saved: "Saved",
  applied: "Applied",
  interview: "Interview",
  waiting: "Awaiting reply",
  accepted: "Accepted",
  rejected: "Rejected",
  deadline_missed: "Deadline missed",
};

export const matchLabelTextEn: Record<MatchLabel, string> = {
  excellent: "Excellent fit",
  good: "Good fit",
  minor_gaps: "Minor gaps",
  not_suitable: "Not suitable",
};

export const criterionStatusLabelsEn: Record<CriterionStatus, string> = {
  match: "Match",
  partial: "Partial match",
  missing: "Missing",
  mismatch: "Mismatch",
};

export const notificationTypeLabelsEn: Record<NotificationType, string> = {
  new_match: "New matching opportunity",
  deadline: "Deadline approaching",
  cv_update: "CV update",
  graduate_program: "Graduate program",
  military: "Military application",
  status_change: "Application status changed",
  recruiter_message: "Recruiter message",
};

/**
 * يُرجع التسميات باللغة الحالية. استخدمه داخل المكوّنات العميلة:
 *   const L = useLabels();  L.oppType(o.type)
 */
export function useLabels() {
  const { lang } = useLocale();
  const ar = lang === "ar";
  return {
    oppType: (t: OpportunityType) =>
      ar ? opportunityTypeLabels[t] : opportunityTypeLabelsEn[t],
    sector: (s: Sector) => (ar ? sectorLabels[s] : sectorLabelsEn[s]),
    degree: (d: DegreeLevel) => (ar ? degreeLevelLabels[d] : degreeLevelLabelsEn[d]),
    workMode: (w: WorkMode) => (ar ? workModeLabels[w] : workModeLabelsEn[w]),
    languageLevel: (l: LanguageLevel) =>
      ar ? languageLevelLabels[l] : languageLevelLabelsEn[l],
    verification: (v: VerificationStatus) =>
      ar ? verificationLabels[v] : verificationLabelsEn[v],
    moderation: (m: ModerationStatus) =>
      ar ? moderationLabels[m] : moderationLabelsEn[m],
    applicationStatus: (a: ApplicationStatus) =>
      ar ? applicationStatusLabels[a] : applicationStatusLabelsEn[a],
    matchLabel: (m: MatchLabel) => (ar ? matchLabelText[m] : matchLabelTextEn[m]),
    criterion: (c: CriterionStatus) =>
      ar ? criterionStatusLabels[c] : criterionStatusLabelsEn[c],
    notification: (n: NotificationType) =>
      ar ? notificationTypeLabels[n] : notificationTypeLabelsEn[n],
  };
}
