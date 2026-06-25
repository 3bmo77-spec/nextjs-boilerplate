import type { CandidateProfile, RecruiterProfile } from "@/lib/types";

/**
 * الملف الافتراضي للباحث عن فرصة — ملف فارغ ومحايد (بلا هوية مفترَضة).
 * كل مستخدم يملأ بياناته بنفسه عبر التسجيل أو تعديل الملف. لا نفترض اسمًا
 * أو سيرة ذاتية أو روابط لأي شخص. في الإنتاج يُستبدل ببيانات المستخدم
 * الحقيقية من قاعدة البيانات بعد المصادقة.
 */
export const emptyCandidate: CandidateProfile = {
  userId: "guest",
  fullName: "",
  headline: "",
  city: "",
  preferredCities: [],
  university: "",
  major: "",
  degreeLevel: "bachelor",
  gpa: 0,
  gpaScale: 5,
  graduationDate: "",
  availabilityDate: "",
  interests: [],
  skills: [],
  languages: [
    { name: "العربية", level: "native" },
    { name: "الإنجليزية", level: "none" },
  ],
  projects: [],
  certifications: [],
  experience: [],
  links: [],
};

/**
 * نُبقي تصدير sampleCandidate كاسم بديل للملف الفارغ حفاظًا على التوافق
 * مع المكوّنات التي تستورده (الهبوط/اللوحة)، لكنه الآن ملف محايد فارغ.
 */
export const sampleCandidate: CandidateProfile = emptyCandidate;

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
