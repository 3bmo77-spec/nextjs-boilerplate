/**
 * مساعد سعي — مساعد ذكي تجريبي مبني على ملف المستخدم والفرص.
 * مصمّم ليُستبدل لاحقًا باستدعاء LLM حقيقي عبر API بنفس التوقيع.
 *
 * يدعم العربية والإنجليزية، ويتعامل مع نطاق أوسع من الطلبات، ويتعرّف على
 * نبرة الإحباط فيردّ بدعم إنساني صادق قبل أن يقترح خطوة عملية صغيرة — لأن
 * البحث عن عمل مرهق، والباحث يستحق مساعدًا يقف بجانبه لا قائمة شروط فقط.
 */
import type { CandidateProfile, Opportunity } from "./types";
import { publishedOpportunities, getOpportunity } from "@/data/opportunities";
import { getOrganization } from "@/data/organizations";
import { rankOpportunities, computeMatch } from "./matching";
import { daysUntil } from "./utils";

type Lang = "ar" | "en";

const suggestedPromptsAr = [
  "ما أفضل الفرص المناسبة لي؟",
  "وش ينقصني قبل التقديم؟",
  "رشّح لي فرص تدريب في الشرقية.",
  "اكتب لي خطاب تقديم.",
  "أي فرص تنتهي قريبًا؟",
  "صراحة تعبت من التقديم وما حصلت شيء.",
];

const suggestedPromptsEn = [
  "What are the best opportunities for me?",
  "What am I missing before applying?",
  "Suggest training opportunities in the Eastern Province.",
  "Write me a cover letter.",
  "Which opportunities are closing soon?",
  "Honestly, I'm exhausted from applying with no luck.",
];

/** الإبقاء على التصدير القديم للتوافق */
export const suggestedPrompts = suggestedPromptsAr;

export function getSuggestedPrompts(lang: Lang = "ar"): string[] {
  return lang === "en" ? suggestedPromptsEn : suggestedPromptsAr;
}

const EASTERN = ["الدمام", "الجبيل", "الخبر", "الظهران", "بقيق", "رأس تنورة"];

function firstName(p: CandidateProfile, lang: Lang): string {
  return p.fullName.split(" ")[0] || (lang === "en" ? "friend" : "صديقي");
}

function oppLine(o: Opportunity, withMatch?: number): string {
  const org = getOrganization(o.organizationId);
  const m = withMatch != null ? ` (${withMatch}%)` : "";
  return `• ${o.title} — ${org?.name ?? ""} · ${o.city}${m}`;
}

/* ----------------------------- كشف النبرة ----------------------------- */

const FRUSTRATION =
  /محبط|محبطة|تعبت|تعبان|تعبانة|يأست|يئست|تيأست|زهقت|ضايق|ضايقة|مضايق|قهر|مقهور|اكتئ|كئيب|خايف|خواف|قلقان|قلقانة|ما ?حصلت|ما ?لقيت|مالقيت|رفضو|كله رفض|كل ?ما ?[أا]قدم|ما ?في ?فايدة|مافي ?فايدة|يائس|فاشل|ما ?أنفع|زعلان|حزين|ضغط|مرهق|frustrat|exhaust|tired|depress|hopeless|giving up|give up|rejected|no luck|can'?t find|stress|anxious|worthless|failure|burn(ed)? ?out|overwhelm/i;

const THANKS = /شكرا|مشكور|يعطيك العافية|تسلم|ممتن|thank|thx|appreciate/i;
const GREETING =
  /^(\s*)(السلام|هلا|هاي|مرحبا|أهلا|اهلا|صباح|مساء|hi|hello|hey|good morning|good evening)\b/i;

/* ----------------------------- المساعد ----------------------------- */

export function generateAssistantReply(
  message: string,
  profile: CandidateProfile,
  lang: Lang = "ar"
): string {
  const q = message.trim();
  const en = lang === "en";
  const name = firstName(profile, lang);

  /* 0) دعم عند الإحباط — أهم من أي شيء، نبدأ به */
  if (FRUSTRATION.test(q)) {
    const ranked = rankOpportunities(profile, publishedOpportunities);
    const best = ranked[0];
    if (en) {
      const bestLine = best
        ? `\n\nLet's start with just one step — don't think about the rest right now:\nThe role "${best.opportunity.title}" matches you ${best.match.matchPercentage}%. Want to open it together and prep your application step by step?`
        : "";
      return `I hear you, ${name}, and what you're feeling is completely normal. 🤍 Job hunting is draining, and rejection never means you've failed or that your effort was wasted — almost everyone who made it felt exactly this way.\n\nApplying is a numbers-and-persistence game far more than it's a test of your worth. Let's lighten the load: instead of applying everywhere, we'll focus on 2–3 roles that truly fit you and make your profile stronger for them.${bestLine}\n\nI'm with you every step. Want to start, or would you like to tell me what's been hardest about applying?`;
    }
    const bestLine = best
      ? `\n\nوخلّني أبدأ معك بخطوة وحدة فقط — لا تفكّر بالباقي الآن:\nفرصة «${best.opportunity.title}» مطابِقة لك بنسبة ${best.match.matchPercentage}%. نفتحها سوا ونجهّز تقديمها خطوة خطوة؟`
      : "";
    return `أسمعك يا ${name}، وكلامك طبيعي تمامًا. 🤍 البحث عن عمل متعِب ومُحبط، والرفض ما يعني أبدًا إنك فاشل أو إن جهدك ضاع — أغلب اللي وصلوا مرّوا بنفس هذا الشعور بالضبط.\n\nالتقديم لعبة أرقام واستمرارية أكثر مما هي اختبار لقيمتك. خلّنا نخفّف الحِمل: بدل ما تقدّم على كل شيء، نركّز على ٢-٣ فرص مطابقة لك فعلًا، ونقوّي ملفك فيها.${bestLine}\n\nأنا معك في كل خطوة. تبي نبدأ، أو تحب تحكي لي وش أكثر شيء متعِبك في التقديم؟`;
  }

  /* شكر */
  if (THANKS.test(q) && q.length < 40) {
    return en
      ? `You're very welcome, ${name} 🤝 I'm here whenever you need me. Best of luck — you've got this.`
      : `العفو يا ${name} 🤝 أنا هنا وقت ما تحتاجني. بالتوفيق، وأبشر بالقبول إن شاء الله.`;
  }

  /* تحية بسيطة */
  if (GREETING.test(q) && q.length < 25) {
    return en
      ? `Hi ${name} 👋 I'm Saee Assistant. I can recommend opportunities, review your readiness, write you a cover letter, or alert you to upcoming deadlines. What would you like to start with?`
      : `هلا ${name} 👋 أنا مساعد سعي. أقدر أرشّح لك فرص، أراجع جاهزيتك، أكتب لك خطاب تقديم، أو أنبّهك للمواعيد القريبة. وش تحب نبدأ فيه؟`;
  }

  /* أفضل الفرص */
  if (
    /أفضل|انسب|أنسب|مناسبة لي|رشح|رشّح|اقترح|اقتراح|وش ?الفرص|أبغى ?فرص|ابي ?فرص|best|suitable|recommend|match|fit|opportunit/i.test(
      q
    ) &&
    !/قارن|خطاب|cover|compare/i.test(q)
  ) {
    let pool = rankOpportunities(profile, publishedOpportunities);
    if (/تعاون|تدريب|صيف|train|intern|co-?op/i.test(q)) {
      pool = pool.filter((r) => r.opportunity.type === "training");
    }
    if (/الشرقية|الدمام|الجبيل|الخبر|الظهران|eastern|dammam|jubail|khobar|dhahran/i.test(q)) {
      pool = pool.filter((r) => EASTERN.includes(r.opportunity.city));
    }
    const top = pool.slice(0, 3);
    if (top.length === 0) {
      return en
        ? `I couldn't find a perfect match for that right now, ${name}, but I'll alert you the moment one appears. Meanwhile I can widen the search or help you strengthen your profile to match more roles — want that?`
        : `ما لقيت فرص مطابقة تمامًا لهالطلب حاليًا يا ${name}، لكن أنبّهك أول ما تنزل. وفي الوقت نفسه أقدر أوسّع البحث أو أساعدك تقوّي ملفك ليطابق فرص أكثر — تحب؟`;
    }
    const lines = top
      .map((r) => oppLine(r.opportunity, r.match.matchPercentage))
      .join("\n");
    return en
      ? `Based on your profile (${profile.major}, GPA ${profile.gpa} of ${profile.gpaScale}), here are your best matches:\n\n${lines}\n\nI'd start with the first — it's the highest match. Want me to open its details or write a cover letter for it?`
      : `بناءً على ملفك (${profile.major}، معدل ${profile.gpa} من ${profile.gpaScale})، هذي أنسب الفرص لك:\n\n${lines}\n\nأنصحك تبدأ بالأولى لأنها الأعلى مطابقة. أفتح لك تفاصيلها أو أكتب لك خطاب تقديم لها؟`;
  }

  /* فرص تنتهي قريبًا */
  if (/تنتهي|قريب|آخر ?موعد|الموعد|deadline|باقي ?لها|تقفل|closing|soon|expire/i.test(q)) {
    const soon = publishedOpportunities
      .map((o) => ({ o, d: daysUntil(o.deadline) }))
      .filter((x) => x.d >= 0 && x.d <= 14)
      .sort((a, b) => a.d - b.d)
      .slice(0, 4);
    if (soon.length === 0)
      return en
        ? `No opportunities are closing in the next two weeks, ${name} — you have time. Want me to recommend roles you can apply to at a calm pace?`
        : `ما فيه فرص تنتهي خلال الأسبوعين القادمين يا ${name} — عندك وقت. تحب أرشّح لك فرص مناسبة تقدّم عليها بهدوء؟`;
    const lines = soon
      .map(({ o, d }) =>
        en
          ? `${oppLine(o)} — ${d === 0 ? "last day today!" : `${d} days left`}`
          : `${oppLine(o)} — ${d === 0 ? "آخر يوم اليوم!" : `باقي ${d} يوم`}`
      )
      .join("\n");
    return en
      ? `Watch these upcoming deadlines, ${name} ⏰:\n\n${lines}\n\nWant me to start with the nearest one?`
      : `انتبه للمواعيد القريبة يا ${name} ⏰:\n\n${lines}\n\nأبدأ معك بأقربها موعدًا؟`;
  }

  /* وش ينقصني / تحسين الملف */
  if (
    /ينقص|أحسّن|احسن|أطوّر|اطور|جاهز|جاهزيتي|قوّي|قوي ملفي|ضعف|نقاط ?ضعف|missing|improve|stronger|weak|ready|readiness/i.test(
      q
    )
  ) {
    const ranked = rankOpportunities(profile, publishedOpportunities);
    const recs =
      ranked[0]?.match.recommendations.slice(0, 3) ??
      (en
        ? ["Add your projects with measurable results.", "Clarify your English level."]
        : ["أضف مشاريعك ونتائجها بالأرقام.", "وضّح مستوى لغتك الإنجليزية."]);
    const body = recs.map((r) => `• ${r}`).join("\n");
    return en
      ? `Let's work on your profile, ${name} — these are the highest-impact points to raise your acceptance odds:\n\n${body}\n\nEach one you address lifts your match across many roles. Want to start with one now?`
      : `خلّنا نشتغل على ملفك يا ${name} — هذي أهم نقاط ترفع قبولك:\n\n${body}\n\nكل نقطة تعالجها ترفع نسبة مطابقتك في فرص كثيرة. تبي نبدأ بوحدة منها الحين؟`;
  }

  /* خطاب تقديم */
  if (/خطاب|cover|اكتب لي|رسالة ?تقديم|write me/i.test(q)) {
    const opp =
      publishedOpportunities.find((o) => /سابك|sabic/i.test(q) && o.id.includes("sabic")) ||
      rankOpportunities(profile, publishedOpportunities)[0]?.opportunity ||
      publishedOpportunities[0];
    const org = getOrganization(opp.organizationId);
    return en
      ? `Here's a draft cover letter for "${opp.title}" at ${org?.name}:\n\nDear ${org?.name} team,\n\nI'm excited to apply for "${opp.title}". I study ${profile.major} at ${profile.university} with a GPA of ${profile.gpa}/${profile.gpaScale}, and I have skills in ${profile.skills
          .slice(0, 3)
          .join(
            ", "
          )}. I'm eager to contribute to your team and apply my knowledge in practice, and I'm fully ready to meet the program's requirements.\n\nThank you for your consideration,\n${profile.fullName}\n\n(Edit before sending, and remember to apply only through the employer's official link.)`
      : `هذي مسودة خطاب تقديم لفرصة «${opp.title}» في ${org?.name}:\n\nالسادة/ ${org?.name} المحترمين،\n\nيسعدني التقدّم لفرصة «${opp.title}». أدرس ${profile.major} في ${profile.university} بمعدل ${profile.gpa} من ${profile.gpaScale}، ولديّ مهارات في ${profile.skills
          .slice(0, 3)
          .join(
            "، "
          )}. أطمح للمساهمة في فريقكم وتطبيق معرفتي عمليًا، وأنا على استعداد تام للالتزام بمتطلبات البرنامج.\n\nشاكرًا لكم حسن اطلاعكم،\n${profile.fullName}\n\n(عدّل الخطاب قبل الإرسال، وتذكّر التقديم عبر الرابط الرسمي للجهة فقط.)`;
  }

  /* مقارنة بين فرصتين */
  if (/قارن|مقارنة|الفرق ?بين|أيهما|ايهما|وش ?أحسن ?بين|compare|difference|which one/i.test(q)) {
    const a = getOpportunity("opp-sabic-coop");
    const b = getOpportunity("opp-neom-coop");
    if (a && b) {
      const ma = computeMatch(profile, a);
      const mb = computeMatch(profile, b);
      const winner = ma.matchPercentage >= mb.matchPercentage ? a : b;
      const worg = getOrganization(winner.organizationId);
      return en
        ? `Quick comparison:\n\n${oppLine(a, ma.matchPercentage)}\n${oppLine(
            b,
            mb.matchPercentage
          )}\n\nThe closer fit to your profile is "${winner.title}" at ${worg?.name}. But if you're flexible on location, the other gives you a different experience. Want me to open the better-fit one's details?`
        : `مقارنة سريعة:\n\n${oppLine(a, ma.matchPercentage)}\n${oppLine(
            b,
            mb.matchPercentage
          )}\n\nالأقرب لملفك هو «${winner.title}» في ${worg?.name}. لكن إن كنت مرنًا بالموقع، الخيار الثاني يعطيك تجربة مختلفة. تبي أفتح لك تفاصيل الأنسب؟`;
    }
  }

  /* هل سيرتي مناسبة لفرصة معيّنة */
  if (
    /سيرتي ?مناسبة|مناسب ?ل|هل ?أقدّ|هل ?اقدر|أقدر ?أقدّم|ينفع ?أقدّم|am i (a )?(good )?fit|can i apply|should i apply|suitable for/i.test(
      q
    )
  ) {
    const opp =
      rankOpportunities(profile, publishedOpportunities)[0]?.opportunity ||
      publishedOpportunities[0];
    const m = computeMatch(profile, opp);
    if (en) {
      const verdict =
        m.matchPercentage >= 70
          ? "Yes, you're a strong candidate 👍"
          : m.matchPercentage >= 50
          ? "Yes you can apply, and small improvements make you stronger."
          : "You can apply, but there are better-fitting roles for you right now.";
      return `For "${opp.title}": your match is ${m.matchPercentage}%. ${verdict}\n\nTop next step: ${m.recommendations[0] ?? "Your profile is complete — apply via the official link."}`;
    }
    const verdict =
      m.matchPercentage >= 70
        ? "نعم، أنت مرشّح قوي لها 👍"
        : m.matchPercentage >= 50
        ? "نعم تقدر تقدّم، ومع تحسينات بسيطة تصير أقوى."
        : "تقدر تقدّم، بس فيه فرص أنسب لملفك حاليًا.";
    return `لفرصة «${opp.title}»: نسبة مطابقتك ${m.matchPercentage}%. ${verdict}\n\n${m.explanationArabic}\n\nأهم خطوة: ${m.recommendations[0] ?? "ملفك مكتمل — قدّم عبر الرابط الرسمي."}`;
  }

  /* كيف أقدّم / الرابط الرسمي */
  if (/كيف ?أقدّ|طريقة ?التقديم|وين ?أقدّم|رابط ?التقديم|أقدّم ?كيف|how (do i|to) apply|where.*apply/i.test(q)) {
    return en
      ? `Applying through Saee is always via the employer's direct official link — Saee never charges fees or applies on your behalf. Open any opportunity and you'll find an "Apply via official link" button. Want me to recommend one to start with?`
      : `التقديم في سعي دائمًا يكون عبر الرابط الرسمي المباشر للجهة — سعي ما يطلب أي رسوم ولا يقدّم نيابةً عنك. افتح أي فرصة وبتلقى زر «التقديم عبر الرابط الرسمي». تبي أرشّح لك فرصة تبدأ فيها؟`;
  }

  /* افتراضي — ودّي وواضح */
  return en
    ? `I'm Saee Assistant 🤝 here for you, ${name}. I can:\n\n• Recommend the best opportunities for your profile.\n• Review your CV readiness and tell you what's missing.\n• Write you a cover letter.\n• Alert you to upcoming deadlines.\n• And if you ever feel discouraged, I'm here to listen and help you keep going.\n\nTry asking: "${suggestedPromptsEn[0]}"`
    : `أنا مساعد سعي 🤝 موجود عشانك يا ${name}. أقدر:\n\n• أرشّح لك أنسب الفرص لملفك.\n• أراجع جاهزية سيرتك وأقول لك وش ينقصك.\n• أكتب لك خطاب تقديم.\n• أنبّهك للمواعيد القريبة.\n• وإذا حسّيت بإحباط، أنا هنا أسمعك وأساعدك تكمل.\n\nجرّب تقول لي: «${suggestedPromptsAr[0]}»`;
}
