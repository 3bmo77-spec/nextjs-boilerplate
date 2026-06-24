/**
 * محرّك المطابقة (MVP) لمنصة سعي.
 * يقارن ملف الباحث مع متطلبات الفرصة عبر معايير موزونة،
 * ويُرجع نسبة مطابقة + تصنيفًا + شرحًا عربيًا قابلاً للتفسير.
 *
 * ⚠️ هذا منطق محاكاة (rule-based) مصمّم ليكون قابلاً للاستبدال لاحقًا
 * بنموذج ذكاء اصطناعي حقيقي (LLM/Embeddings) دون تغيير الواجهة.
 * يكفي الإبقاء على نفس توقيع الدالة وإرجاع MatchResult.
 */
import type {
  CandidateProfile,
  Opportunity,
  MatchCriterion,
  MatchResult,
  MatchLabel,
  CriterionStatus,
  LanguageLevel,
} from "./types";
import { matchLabelText } from "./labels";

const languageRank: Record<LanguageLevel, number> = {
  none: 0,
  basic: 1,
  intermediate: 2,
  advanced: 3,
  native: 4,
};

const degreeRank: Record<string, number> = {
  high_school: 0,
  diploma: 1,
  bachelor: 2,
  master: 3,
  phd: 4,
};

/** تطبيع المعدل إلى مقياس موحّد (من 5) */
function normalizeGpa(gpa: number, scale: 4 | 5): number {
  return scale === 5 ? gpa : (gpa / 4) * 5;
}

/** مطابقة نصية مرنة (تجاهل المسافات والتشكيل البسيط) */
function softIncludes(haystack: string[], needle: string): boolean {
  const n = needle.trim();
  return haystack.some(
    (h) => h.includes(n) || n.includes(h) || h.trim() === n
  );
}

export function computeMatch(
  profile: CandidateProfile,
  opp: Opportunity
): MatchResult {
  const criteria: MatchCriterion[] = [];

  /* ---------- 1) التخصص (الوزن الأعلى) ---------- */
  const majorOpen = opp.majors.includes("الكل");
  const majorMatch = majorOpen || softIncludes(opp.majors, profile.major);
  criteria.push({
    key: "major",
    label: "التخصص",
    weight: 25,
    status: majorMatch ? "match" : "mismatch",
    note: majorMatch
      ? "تخصصك ضمن التخصصات المطلوبة للفرصة."
      : `الفرصة تتطلب: ${opp.majors.slice(0, 3).join("، ")}.`,
  });

  /* ---------- 2) المعدل التراكمي ---------- */
  if (opp.minGpa != null && opp.gpaScale) {
    const userGpa = normalizeGpa(profile.gpa, profile.gpaScale);
    const reqGpa = normalizeGpa(opp.minGpa, opp.gpaScale);
    let status: CriterionStatus;
    if (userGpa >= reqGpa) status = "match";
    else if (userGpa >= reqGpa - 0.3) status = "partial";
    else status = "mismatch";
    criteria.push({
      key: "gpa",
      label: "المعدل التراكمي",
      weight: 15,
      status,
      note:
        status === "match"
          ? "معدلك يستوفي الحد المطلوب."
          : status === "partial"
          ? `معدلك قريب من الحد المطلوب (${opp.minGpa} من ${opp.gpaScale}).`
          : `الفرصة تتطلب معدل ${opp.minGpa} من ${opp.gpaScale} على الأقل.`,
    });
  } else {
    criteria.push({
      key: "gpa",
      label: "المعدل التراكمي",
      weight: 8,
      status: "match",
      note: "لا يوجد حد أدنى محدد للمعدل.",
    });
  }

  /* ---------- 3) المستوى الدراسي ---------- */
  const userDeg = degreeRank[profile.degreeLevel] ?? 2;
  const accepts = opp.degreeLevels.map((d) => degreeRank[d]);
  const degMatch = opp.degreeLevels.includes(profile.degreeLevel);
  const degClose = accepts.some((d) => Math.abs(d - userDeg) <= 1);
  criteria.push({
    key: "degree",
    label: "المستوى الدراسي",
    weight: 12,
    status: degMatch ? "match" : degClose ? "partial" : "mismatch",
    note: degMatch
      ? "مستواك الدراسي مطابق."
      : "تحقق من اشتراطات المستوى الدراسي للفرصة.",
  });

  /* ---------- 4) المهارات ---------- */
  const required = opp.requiredSkills;
  const matchedSkills = required.filter((s) => softIncludes(profile.skills, s));
  const skillRatio = required.length ? matchedSkills.length / required.length : 1;
  let skillStatus: CriterionStatus;
  if (skillRatio >= 0.75) skillStatus = "match";
  else if (skillRatio >= 0.4) skillStatus = "partial";
  else if (skillRatio > 0) skillStatus = "partial";
  else skillStatus = "missing";
  const missingSkills = required.filter((s) => !softIncludes(profile.skills, s));
  criteria.push({
    key: "skills",
    label: "المهارات",
    weight: 18,
    status: skillStatus,
    note:
      skillStatus === "match"
        ? "مهاراتك تغطي متطلبات الفرصة."
        : missingSkills.length
        ? `أضف هذه المهارات لرفع المطابقة: ${missingSkills.slice(0, 3).join("، ")}.`
        : "لم نتمكن من قراءة مهارات كافية من ملفك.",
  });

  /* ---------- 5) المدينة ---------- */
  const cityMatch =
    profile.city === opp.city ||
    profile.preferredCities.includes(opp.city) ||
    opp.workMode === "remote";
  criteria.push({
    key: "city",
    label: "الموقع",
    weight: 10,
    status: cityMatch ? "match" : "partial",
    note: cityMatch
      ? "موقع الفرصة ضمن مدنك المفضّلة."
      : `الفرصة في ${opp.city} — تأكد من إمكانية الانتقال.`,
  });

  /* ---------- 6) الخبرة ---------- */
  const userExpYears = profile.experience.length >= 1 ? 1 : 0;
  let expStatus: CriterionStatus;
  if (opp.experienceYears === 0) expStatus = "match";
  else if (userExpYears >= opp.experienceYears) expStatus = "match";
  else expStatus = "partial";
  criteria.push({
    key: "experience",
    label: "الخبرة",
    weight: 8,
    status: expStatus,
    note:
      opp.experienceYears === 0
        ? "الفرصة لا تتطلب خبرة سابقة."
        : expStatus === "match"
        ? "خبرتك تستوفي المطلوب."
        : `يُفضّل خبرة ${opp.experienceYears} سنة — أبرز تدريبك ومشاريعك.`,
  });

  /* ---------- 7) اللغة الإنجليزية ---------- */
  const userEng =
    profile.languages.find((l) => l.name.includes("نجليز"))?.level ?? "none";
  const engStatus: CriterionStatus =
    languageRank[userEng] >= languageRank[opp.englishRequired]
      ? "match"
      : languageRank[userEng] >= languageRank[opp.englishRequired] - 1
      ? "partial"
      : userEng === "none"
      ? "missing"
      : "mismatch";
  criteria.push({
    key: "language",
    label: "اللغة الإنجليزية",
    weight: 7,
    status: engStatus,
    note:
      engStatus === "match"
        ? "مستوى لغتك الإنجليزية مناسب."
        : userEng === "none"
        ? "اللغة الإنجليزية غير واضحة في ملفك — أضف مستواك."
        : "ارفع مستوى الإنجليزية أو وضّحه في السيرة.",
  });

  /* ---------- 8) المستندات المطلوبة ---------- */
  const hasCv = !!profile.cv;
  const needsTrainingLetter = opp.requiredDocuments.some((d) =>
    d.includes("خطاب")
  );
  const docStatus: CriterionStatus = !hasCv
    ? "missing"
    : needsTrainingLetter && !profile.trainingRequirements
    ? "partial"
    : "match";
  criteria.push({
    key: "documents",
    label: "المستندات",
    weight: 5,
    status: docStatus,
    note: !hasCv
      ? "ارفع سيرتك الذاتية أولاً."
      : docStatus === "partial"
      ? "تحتاج إرفاق خطاب التدريب من الجامعة."
      : "مستنداتك الأساسية مكتملة.",
  });

  /* ---------- حساب النسبة ---------- */
  const statusScore: Record<CriterionStatus, number> = {
    match: 1,
    partial: 0.55,
    missing: 0.15,
    mismatch: 0,
  };
  const totalWeight = criteria.reduce((s, c) => s + c.weight, 0);
  const earned = criteria.reduce(
    (s, c) => s + c.weight * statusScore[c.status],
    0
  );
  let percentage = Math.round((earned / totalWeight) * 100);

  // عقوبة قوية إن كان التخصص غير مطابق (عامل حاسم)
  if (!majorMatch && !majorOpen) percentage = Math.min(percentage, 45);

  const matchLabel = labelFromPercentage(percentage, majorMatch || majorOpen);

  const matchedCriteria = criteria.filter(
    (c) => c.status === "match" || c.status === "partial"
  );
  const missingCriteria = criteria.filter(
    (c) => c.status === "missing" || c.status === "mismatch" || c.status === "partial"
  );

  const recommendations = buildRecommendations(criteria);
  const explanationArabic = buildExplanation(
    percentage,
    matchLabel,
    criteria,
    opp
  );

  return {
    opportunityId: opp.id,
    matchPercentage: percentage,
    matchLabel,
    matchedCriteria,
    missingCriteria,
    allCriteria: criteria,
    recommendations,
    explanationArabic,
  };
}

function labelFromPercentage(p: number, majorOk: boolean): MatchLabel {
  if (!majorOk) return "not_suitable";
  if (p >= 85) return "excellent";
  if (p >= 70) return "good";
  if (p >= 50) return "minor_gaps";
  return "not_suitable";
}

function buildRecommendations(criteria: MatchCriterion[]): string[] {
  const recs: string[] = [];
  for (const c of criteria) {
    if (c.status === "missing" || c.status === "partial" || c.status === "mismatch") {
      recs.push(c.note);
    }
  }
  if (recs.length === 0) {
    recs.push("ملفك مكتمل ومطابق — قدّم مباشرة عبر الرابط الرسمي للفرصة.");
  }
  return recs.slice(0, 5);
}

function buildExplanation(
  p: number,
  label: MatchLabel,
  criteria: MatchCriterion[],
  opp: Opportunity
): string {
  const strong = criteria
    .filter((c) => c.status === "match")
    .map((c) => c.label);
  const weak = criteria
    .filter((c) => c.status !== "match")
    .map((c) => c.label);

  const labelAr = matchLabelText[label];
  let txt = `نسبة المطابقة: ${p}%. النتيجة: ${labelAr}. `;
  if (strong.length) {
    txt += `سبب الترشيح: ${strong.slice(0, 3).join("، ")} تتوافق مع متطلبات «${opp.title}». `;
  }
  if (weak.length) {
    txt += `ينقصك تحسين: ${weak.slice(0, 3).join("، ")}.`;
  }
  return txt.trim();
}

/** ترتيب الفرص حسب الأنسب للمستخدم */
export function rankOpportunities(
  profile: CandidateProfile,
  opps: Opportunity[]
): { opportunity: Opportunity; match: MatchResult }[] {
  return opps
    .map((o) => ({ opportunity: o, match: computeMatch(profile, o) }))
    .sort((a, b) => b.match.matchPercentage - a.match.matchPercentage);
}
