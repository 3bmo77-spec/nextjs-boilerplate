/**
 * تحليل السيرة الذاتية (MVP) — منطق محاكاة.
 * مصمّم ليُستبدل لاحقًا بتحليل حقيقي عبر:
 *   1) استخراج النص من PDF/DOCX (مثل pdf-parse / mammoth).
 *   2) إرسال النص إلى نموذج LLM لاستخراج الحقول والتحليل.
 * يكفي الإبقاء على نفس توقيع الدالة وإرجاع CVAnalysis / CandidateProfile.
 */
import type { CandidateProfile, CVAnalysis } from "./types";

/**
 * محاكاة استخراج بيانات الملف من السيرة.
 * هنا نُرجع ملفًا جاهزًا (للعرض)، وفي الإنتاج يُبنى من نص الملف الفعلي.
 */
export function analyzeCv(profile: CandidateProfile): CVAnalysis {
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const missingSections: string[] = [];
  const improvements: string[] = [];

  // نقاط القوة
  if (profile.gpa / profile.gpaScale >= 0.8)
    strengths.push("معدل تراكمي مرتفع يعزّز فرص القبول.");
  if (profile.skills.length >= 4)
    strengths.push("قائمة مهارات جيدة ومتنوعة.");
  if (profile.projects.length >= 1)
    strengths.push("وجود مشاريع عملية يدعم سيرتك الأكاديمية.");
  if (profile.experience.length >= 1)
    strengths.push("خبرة تدريبية سابقة تمنحك أفضلية.");

  // نقاط الضعف / النواقص
  const eng = profile.languages.find((l) => l.name.includes("نجليز"));
  if (!eng || eng.level === "none" || eng.level === "basic") {
    weaknesses.push("اللغة الإنجليزية غير واضحة أو ضعيفة في السيرة.");
    improvements.push("أضف مستوى اللغة الإنجليزية بدقة (متوسط/متقدم).");
  }
  if (profile.projects.length === 0) {
    missingSections.push("المشاريع الجامعية");
    improvements.push("أضف مشاريعك الجامعية لرفع نسبة المطابقة.");
  }
  if (profile.certifications.length === 0) {
    missingSections.push("الشهادات والدورات");
    improvements.push("أضف الشهادات والدورات ذات الصلة بتخصصك.");
  }
  if (!profile.trainingRequirements) {
    improvements.push("وضّح مدة ومتطلبات التدريب المطلوبة من جامعتك.");
  }
  if (profile.skills.length < 4) {
    improvements.push("أضف مهارات تقنية محددة مرتبطة بمجالك.");
  }

  // الكلمات المفتاحية الموصى بها (تعتمد على التخصص)
  const recommendedKeywords = keywordsForMajor(profile.major);

  // جاهزية مهنية (0..100)
  let score = 50;
  score += Math.min(profile.skills.length, 6) * 3;
  score += profile.projects.length * 5;
  score += profile.certifications.length * 4;
  score += profile.experience.length * 6;
  if (eng && (eng.level === "intermediate" || eng.level === "advanced" || eng.level === "native"))
    score += 8;
  if (profile.gpa / profile.gpaScale >= 0.8) score += 6;
  const readinessScore = Math.max(0, Math.min(100, score));

  const summaryArabic =
    readinessScore >= 80
      ? "سيرتك قوية وجاهزة للتقديم على التدريب التعاوني وبرامج الخريجين في الشركات الصناعية والتقنية."
      : readinessScore >= 60
      ? "سيرتك جيدة وتحتاج تحسينات بسيطة لرفع فرص القبول."
      : "سيرتك تحتاج إكمال عدة أقسام قبل التقديم على الفرص التنافسية.";

  return {
    readinessScore,
    strengths: strengths.length ? strengths : ["ملف أساسي قابل للتطوير."],
    weaknesses: weaknesses.length ? weaknesses : ["لا توجد ملاحظات جوهرية."],
    missingSections,
    improvements,
    recommendedKeywords,
    suggestedOpportunityTypes: profile.interests.length
      ? profile.interests
      : ["training", "fresh_grad", "tamheer"],
    summaryArabic,
  };
}

function keywordsForMajor(major: string): string[] {
  if (major.includes("كيميائية") || major.includes("بترول"))
    return ["السلامة الصناعية", "وحدات التقطير", "HYSYS", "تحليل العمليات", "HSE"];
  if (major.includes("حاسب") || major.includes("برمجيات"))
    return ["JavaScript", "React", "SQL", "Git", "هياكل البيانات", "REST API"];
  if (major.includes("مالية") || major.includes("محاسبة") || major.includes("اقتصاد"))
    return ["التحليل المالي", "Excel", "النمذجة المالية", "CFA", "IFRS"];
  if (major.includes("مدنية") || major.includes("عمارة"))
    return ["AutoCAD", "BIM", "إدارة المشاريع", "الاستدامة", "Primavera"];
  return ["مهارات التواصل", "العمل الجماعي", "إدارة الوقت", "حل المشكلات"];
}
