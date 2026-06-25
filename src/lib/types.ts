/**
 * نماذج البيانات (Data Models) لمنصة سعي
 * هذه الأنواع مصمّمة لتكون جاهزة لقاعدة بيانات PostgreSQL / Supabase
 * ولمشاركتها مع تطبيق الجوال (React Native / Expo) عبر API موحّد.
 */

/* ------------------------------------------------------------------ */
/* المستخدمون والأدوار                                                  */
/* ------------------------------------------------------------------ */

export type UserRole = "seeker" | "recruiter" | "admin";

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string; // ISO date
}

/* ------------------------------------------------------------------ */
/* التصنيفات الثابتة                                                    */
/* ------------------------------------------------------------------ */

export type OpportunityType =
  | "training" // تدريب (تعاوني/صيفي) — مدمجان لعدم وجود فرق جوهري
  | "tamheer" // تمهير
  | "graduate_program" // برنامج تطوير الخريجين
  | "fresh_grad" // وظيفة حديثي التخرج / Entry Level — مدمجان (لا فرق جوهري)
  | "end_with_employment" // برنامج منتهٍ بالتوظيف
  | "military_college" // كلية عسكرية
  | "military_job" // وظيفة عسكرية
  | "government" // وظيفة حكومية
  | "semi_government" // وظيفة شبه حكومية
  | "private"; // وظيفة قطاع خاص

export type Sector =
  | "energy" // الطاقة
  | "petrochemicals" // البتروكيماويات
  | "technology" // التقنية
  | "banking" // البنوك
  | "consulting" // الاستشارات
  | "healthcare" // الصحة
  | "defense" // الدفاع
  | "aviation" // الطيران
  | "government" // الحكومة
  | "semi_government" // شبه حكومي
  | "pif" // شركات صندوق الاستثمارات العامة
  | "education" // التعليم
  | "industry" // الصناعة
  | "logistics"; // الخدمات اللوجستية

export type DegreeLevel =
  | "high_school" // ثانوية
  | "diploma" // دبلوم
  | "bachelor" // بكالوريوس
  | "master" // ماجستير
  | "phd"; // دكتوراه

export type WorkMode = "onsite" | "remote" | "hybrid";

export type LanguageLevel = "none" | "basic" | "intermediate" | "advanced" | "native";

/* ------------------------------------------------------------------ */
/* حالة التحقّق من الفرصة                                               */
/* ------------------------------------------------------------------ */

export type VerificationStatus =
  | "verified_source" // موثّق من المصدر
  | "recruiter_added" // مضاف بواسطة جهة التوظيف
  | "under_review" // قيد المراجعة
  | "official_feed" // منقول من مصدر رسمي
  | "incomplete"; // غير مكتمل التحقق

/* حالة المراجعة (للوحة المشرف وجهة التوظيف) */
export type ModerationStatus =
  | "draft" // مسودة
  | "pending" // قيد المراجعة
  | "approved" // معتمد
  | "rejected" // مرفوض
  | "needs_changes"; // يحتاج تعديلات

/* ------------------------------------------------------------------ */
/* الجهات والمنظمات                                                     */
/* ------------------------------------------------------------------ */

export interface Organization {
  id: string;
  name: string;
  nameEn?: string;
  sector: Sector;
  about: string;
  city: string;
  logoText: string; // أحرف مختصرة للشعار النائب
  brandColor: string; // لون الشعار النائب (hsl/hex)
  website?: string;
  verified: boolean;
  typicalPrograms: OpportunityType[];
  lastUpdated: string; // ISO date
  sourceStatus: VerificationStatus;
}

/* ------------------------------------------------------------------ */
/* الفرص                                                               */
/* ------------------------------------------------------------------ */

export interface Opportunity {
  id: string;
  title: string;
  organizationId: string;
  type: OpportunityType;
  sector: Sector;
  city: string;
  workMode: WorkMode;
  postedAt: string; // ISO date
  deadline: string; // ISO date
  verification: VerificationStatus;
  moderation: ModerationStatus;
  featured: boolean;
  sourceUrl?: string; // رابط المصدر الرسمي للتقديم
  applyUrl?: string; // رابط التقديم المباشر للإعلان (deep link) — يُفضَّل على sourceUrl
  summary: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
  preferredQualifications: string[];
  requiredDocuments: string[];
  applicationMethod: string;
  tags: string[];

  // معايير المطابقة
  majors: string[]; // التخصصات المقبولة
  minGpa?: number; // الحد الأدنى للمعدل (من 5)
  gpaScale?: 4 | 5;
  degreeLevels: DegreeLevel[];
  requiredSkills: string[];
  preferredSkills: string[];
  experienceYears: number; // 0 = لا تتطلب خبرة
  englishRequired: LanguageLevel;

  // سمات إضافية للفلترة
  noExperienceRequired: boolean;
  freshGradFriendly: boolean;
  endsWithEmployment: boolean;
  stipend?: string; // المكافأة/الراتب إن وُجد
  durationMonths?: number; // مدة التدريب إن وُجدت

  // حالة الفتح
  comingSoon?: boolean; // الفرصة لم تُفتح بعد — تُعرض بشارة «قريبًا»
  applyWindow?: string; // نص ودّي عن موعد الفتح المتوقّع (مثل: «يُفتح سنويًا في يناير»)
  rolling?: boolean; // تقديم مستمر/حسب إعلان الجهة (بلا موعد نهائي ثابت)
}

/* ------------------------------------------------------------------ */
/* ملف الباحث عن فرصة                                                   */
/* ------------------------------------------------------------------ */

export interface ProjectItem {
  name: string;
  description: string;
}

export interface ExperienceItem {
  title: string;
  org: string;
  period: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
}

export interface CandidateProfile {
  userId: string;
  fullName: string;
  headline: string; // وصف موجز (مثل: طالب هندسة كيميائية)
  city: string;
  preferredCities: string[];
  university: string;
  major: string;
  degreeLevel: DegreeLevel;
  gpa: number;
  gpaScale: 4 | 5;
  graduationDate: string; // ISO date
  availabilityDate: string; // تاريخ الجاهزية
  interests: OpportunityType[];
  skills: string[];
  languages: { name: string; level: LanguageLevel }[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  experience: ExperienceItem[];
  cv?: CVFile;
  links: { label: string; url: string }[];
  trainingRequirements?: string; // متطلبات التدريب من الجامعة مثلًا
}

export interface CVFile {
  fileName: string;
  fileType: "pdf" | "docx";
  sizeKb: number;
  uploadedAt: string;
}

export interface RecruiterProfile {
  userId: string;
  fullName: string;
  jobTitle: string;
  organizationId: string;
  email: string;
  phone?: string;
}

/* ------------------------------------------------------------------ */
/* محرّك المطابقة                                                       */
/* ------------------------------------------------------------------ */

export type CriterionStatus = "match" | "partial" | "missing" | "mismatch";
// مطابق | مطابق جزئيًا | ناقص | غير مطابق

export type MatchLabel = "excellent" | "good" | "minor_gaps" | "not_suitable";
// مناسب جدًا | مناسب | يحتاج تعديلات بسيطة | غير مناسب

export interface MatchCriterion {
  key: string;
  label: string; // العنوان بالعربية
  status: CriterionStatus;
  weight: number; // الوزن النسبي
  note: string; // شرح موجز بالعربية
}

export interface MatchResult {
  opportunityId: string;
  matchPercentage: number; // 0..100
  matchLabel: MatchLabel;
  matchedCriteria: MatchCriterion[];
  missingCriteria: MatchCriterion[];
  allCriteria: MatchCriterion[];
  recommendations: string[]; // توصيات لتحسين الفرصة
  explanationArabic: string; // شرح سبب الترشيح
}

/* ------------------------------------------------------------------ */
/* تحليل السيرة الذاتية بالذكاء الاصطناعي                                */
/* ------------------------------------------------------------------ */

export interface CVAnalysis {
  readinessScore: number; // 0..100 جاهزية مهنية
  strengths: string[];
  weaknesses: string[];
  missingSections: string[];
  improvements: string[];
  recommendedKeywords: string[];
  suggestedOpportunityTypes: OpportunityType[];
  summaryArabic: string;
}

/* ------------------------------------------------------------------ */
/* التقديمات والمحفوظات                                                 */
/* ------------------------------------------------------------------ */

export type ApplicationStatus =
  | "saved" // محفوظة
  | "applied" // تم التقديم
  | "interview" // مقابلة
  | "waiting" // بانتظار الرد
  | "accepted" // مقبول
  | "rejected" // مرفوض
  | "deadline_missed"; // فات الموعد

export interface Application {
  id: string;
  opportunityId: string;
  status: ApplicationStatus;
  updatedAt: string;
  note?: string;
}

export interface SavedOpportunity {
  opportunityId: string;
  savedAt: string;
}

/* ------------------------------------------------------------------ */
/* الإشعارات                                                           */
/* ------------------------------------------------------------------ */

export type NotificationType =
  | "new_match"
  | "deadline"
  | "cv_update"
  | "graduate_program"
  | "military"
  | "status_change"
  | "recruiter_message";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
  opportunityId?: string;
}

/* ------------------------------------------------------------------ */
/* مساعد سعي (الدردشة)                                                  */
/* ------------------------------------------------------------------ */

export interface AssistantMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}
