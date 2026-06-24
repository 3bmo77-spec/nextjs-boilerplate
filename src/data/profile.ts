import type { CandidateProfile, RecruiterProfile } from "@/lib/types";

/**
 * ملف تجريبي للباحث عن فرصة — يُستخدم كحالة افتراضية في الـ MVP.
 * في الإنتاج يُستبدل ببيانات المستخدم من قاعدة البيانات / المصادقة.
 */
export const sampleCandidate: CandidateProfile = {
  userId: "user-1",
  fullName: "ريم العتيبي",
  headline: "طالبة هندسة كيميائية — السنة الرابعة",
  city: "الدمام",
  preferredCities: ["الدمام", "الجبيل", "الخبر"],
  university: "جامعة الملك فهد للبترول والمعادن",
  major: "الهندسة الكيميائية",
  degreeLevel: "bachelor",
  gpa: 4.2,
  gpaScale: 5,
  graduationDate: "2027-01-15",
  availabilityDate: "2026-07-01",
  interests: ["training", "graduate_program"],
  skills: [
    "تحليل البيانات",
    "السلامة الصناعية",
    "Excel",
    "إدارة المشاريع",
    "العمل الجماعي",
  ],
  languages: [
    { name: "العربية", level: "native" },
    { name: "الإنجليزية", level: "intermediate" },
  ],
  projects: [
    {
      name: "مشروع تحسين كفاءة وحدة تقطير",
      description: "مشروع تخرّج لمحاكاة وتحسين استهلاك الطاقة في وحدة تقطير.",
    },
  ],
  certifications: [
    { name: "أساسيات السلامة الصناعية", issuer: "OSHA" },
    { name: "تحليل البيانات بـ Excel", issuer: "Coursera" },
  ],
  experience: [
    {
      title: "متدربة صيفية",
      org: "شركة بتروكيماويات محلية",
      period: "صيف 2025 (شهرين)",
    },
  ],
  cv: {
    fileName: "Reem-CV.pdf",
    fileType: "pdf",
    sizeKb: 248,
    uploadedAt: "2026-06-20",
  },
  links: [
    { label: "LinkedIn", url: "https://linkedin.com/in/example" },
    { label: "GitHub", url: "https://github.com/example" },
  ],
  trainingRequirements:
    "تتطلب الجامعة تدريبًا تعاونيًا لا تقل مدته عن 28 أسبوعًا مع خطاب رسمي.",
};

export const sampleRecruiter: RecruiterProfile = {
  userId: "user-2",
  fullName: "سعود الحربي",
  jobTitle: "أخصائي استقطاب المواهب",
  organizationId: "org-elm",
  email: "recruiter@example.com",
  phone: "+966500000000",
};

/** نسبة اكتمال الملف (تُحسب من الحقول المعبّأة) */
export function profileCompletion(p: CandidateProfile): {
  percent: number;
  missing: string[];
} {
  const checks: { ok: boolean; label: string }[] = [
    { ok: !!p.fullName, label: "الاسم الكامل" },
    { ok: !!p.university && !!p.major, label: "المعلومات الأكاديمية" },
    { ok: !!p.gpa, label: "المعدل التراكمي" },
    { ok: p.skills.length >= 3, label: "المهارات (3 على الأقل)" },
    { ok: p.languages.length >= 1, label: "اللغات" },
    { ok: p.projects.length >= 1, label: "المشاريع" },
    { ok: p.certifications.length >= 1, label: "الشهادات" },
    { ok: p.experience.length >= 1, label: "الخبرات" },
    { ok: !!p.cv, label: "السيرة الذاتية" },
    { ok: p.preferredCities.length >= 1, label: "المدن المفضّلة" },
    { ok: !!p.availabilityDate, label: "تاريخ الجاهزية" },
    {
      ok: p.languages.some(
        (l) => l.name.includes("نجليز") && l.level !== "none"
      ),
      label: "مستوى اللغة الإنجليزية",
    },
  ];
  const done = checks.filter((c) => c.ok).length;
  const percent = Math.round((done / checks.length) * 100);
  const missing = checks.filter((c) => !c.ok).map((c) => c.label);
  return { percent, missing };
}
