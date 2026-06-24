/**
 * تحويل طلب نشر مُعتمَد (Submission) إلى فرصة منشورة (Opportunity)
 * تظهر للباحثين عن فرص في صفحات الاستكشاف ولوحة التحكّم.
 */

import type { Submission } from "@/data/submissions";
import type { Opportunity, WorkMode } from "@/lib/types";
import { getOrganization } from "@/data/organizations";

/** معرّف الفرصة المنشورة المشتقّ من معرّف الطلب (حتميّ لتمكين إلغاء النشر) */
export function publishedIdFor(submissionId: string): string {
  return submissionId.startsWith("opp-") ? submissionId : `pub-${submissionId}`;
}

function inferWorkMode(city: string): WorkMode {
  return /عن\s*بُعد|remote/i.test(city) ? "remote" : "onsite";
}

/**
 * يبني فرصة كاملة من طلب معتمد. الطلبات تحمل حقولًا محدودة، لذا تُملأ
 * البقية بقيم افتراضية معقولة. التحقّق (verification) والتمييز (featured)
 * يأتيان من قرار المشرف.
 */
export function submissionToOpportunity(sub: Submission): Opportunity {
  const org = getOrganization(sub.organizationId);
  return {
    id: publishedIdFor(sub.id),
    title: sub.title,
    organizationId: sub.organizationId,
    type: sub.type,
    sector: org?.sector ?? "technology",
    city: sub.city,
    workMode: inferWorkMode(sub.city),
    postedAt: new Date().toISOString().slice(0, 10),
    deadline: sub.deadline,
    // التحقّق يُضبط بقرار المشرف (verified_source عند الاعتماد)
    verification: sub.verification,
    moderation: "approved",
    featured: Boolean((sub as { featured?: boolean }).featured),
    sourceUrl: sub.sourceUrl,
    applyUrl: sub.applyUrl,
    summary: sub.summary,
    description: sub.summary,
    responsibilities: [],
    requirements: [],
    preferredQualifications: [],
    requiredDocuments: ["السيرة الذاتية"],
    applicationMethod: sub.applyUrl
      ? "التقديم عبر صفحة التقديم المباشرة الموثّقة."
      : "التقديم عبر الرابط الرسمي للجهة.",
    tags: sub.sourceName ? [sub.sourceName] : [],
    majors: [],
    degreeLevels: ["bachelor"],
    requiredSkills: [],
    preferredSkills: [],
    experienceYears: 0,
    englishRequired: "none",
    noExperienceRequired: true,
    freshGradFriendly: true,
    endsWithEmployment: sub.type === "end_with_employment",
    gpaScale: 5,
  };
}
