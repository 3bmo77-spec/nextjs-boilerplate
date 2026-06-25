/**
 * قاموس النصوص الثابتة للواجهة (عربي/إنجليزي).
 * المفتاح ثابت، والقيمة تحمل الصيغتين. أضف مفاتيح جديدة هنا فقط.
 */
export interface Message {
  ar: string;
  en: string;
}

export const messages = {
  /* ---------- عام / أزرار ---------- */
  "common.appName": { ar: "سعي", en: "Saee" },
  "common.tagline": { ar: "فرص تستحق سعيك", en: "Opportunities worth your effort" },
  "common.next": { ar: "التالي", en: "Next" },
  "common.back": { ar: "السابق", en: "Back" },
  "common.skip": { ar: "تخطٍّ الآن", en: "Skip for now" },
  "common.save": { ar: "حفظ", en: "Save" },
  "common.saveChanges": { ar: "حفظ التغييرات", en: "Save changes" },
  "common.cancel": { ar: "إلغاء", en: "Cancel" },
  "common.close": { ar: "إغلاق", en: "Close" },
  "common.apply": { ar: "التقديم عبر الرابط الرسمي", en: "Apply via official link" },
  "common.viewAll": { ar: "عرض الكل", en: "View all" },
  "common.search": { ar: "بحث", en: "Search" },
  "common.loading": { ar: "جارٍ التحميل…", en: "Loading…" },
  "common.optional": { ar: "اختياري", en: "Optional" },
  "common.required": { ar: "مطلوب", en: "Required" },
  "common.of": { ar: "من", en: "of" },

  /* ---------- التنقّل ---------- */
  "nav.home": { ar: "الرئيسية", en: "Home" },
  "nav.opportunities": { ar: "الفرص", en: "Opportunities" },
  "nav.saved": { ar: "المحفوظة", en: "Saved" },
  "nav.assistant": { ar: "مساعد سعي", en: "Saee Assistant" },
  "nav.account": { ar: "حسابي", en: "Account" },
  "nav.dashboard": { ar: "لوحتي", en: "Dashboard" },
  "nav.profile": { ar: "ملفي", en: "Profile" },
  "nav.cv": { ar: "سيرتي الذاتية", en: "My CV" },
  "nav.organizations": { ar: "الجهات", en: "Organizations" },
  "nav.applications": { ar: "تقديماتي", en: "My applications" },
  "nav.settings": { ar: "الإعدادات", en: "Settings" },
  "nav.howItWorks": { ar: "كيف يعمل سعي", en: "How Saee works" },
  "nav.forRecruiters": { ar: "لجهات التوظيف", en: "For recruiters" },
  "auth.login": { ar: "تسجيل الدخول", en: "Log in" },
  "auth.loginShort": { ar: "دخول", en: "Log in" },
  "auth.start": { ar: "ابدأ الآن", en: "Get started" },
  "common.menu": { ar: "القائمة", en: "Menu" },
  "nav.safetyTitle": { ar: "تنبيه أمان", en: "Safety notice" },
  "nav.safetyBody": {
    ar: "قدّم دائمًا عبر الروابط الرسمية للجهات. سعي لا يطلب أي رسوم.",
    en: "Always apply through employers' official links. Saee never charges any fees.",
  },

  /* ---------- الترويسة ---------- */
  "header.searchPlaceholder": {
    ar: "ابحث عن فرصة، جهة، أو تخصص…",
    en: "Search for an opportunity, employer, or field…",
  },
  "header.notifications": { ar: "الإشعارات", en: "Notifications" },
  "header.language": { ar: "اللغة", en: "Language" },
  "header.switchToEn": { ar: "English", en: "English" },
  "header.switchToAr": { ar: "العربية", en: "العربية" },

  /* ---------- التسجيل (Onboarding) ---------- */
  "onb.step": { ar: "الخطوة", en: "Step" },
  "onb.step1": { ar: "معلوماتك الأكاديمية", en: "Academic info" },
  "onb.step2": { ar: "اهتماماتك", en: "Your interests" },
  "onb.step3": { ar: "سيرتك الذاتية", en: "Your CV" },
  "onb.acadTitle": {
    ar: "لنتعرّف على مسارك الأكاديمي",
    en: "Let's get to know your academic path",
  },
  "onb.acadDesc": {
    ar: "نستخدم هذه المعلومات لمطابقتك مع أنسب الفرص.",
    en: "We use this to match you with the most relevant opportunities.",
  },
  "onb.university": { ar: "الجامعة", en: "University" },
  "onb.universityHint": {
    ar: "اختر من القائمة لتفادي الأخطاء الإملائية",
    en: "Pick from the list to avoid spelling mistakes",
  },
  "onb.major": { ar: "التخصص", en: "Major" },
  "onb.majorPlaceholder": { ar: "مثال: الهندسة الكيميائية", en: "e.g. Chemical Engineering" },
  "onb.degreeLevel": { ar: "المستوى الدراسي", en: "Degree level" },
  "onb.gpa": { ar: "المعدل التراكمي", en: "GPA" },
  "onb.interestsTitle": { ar: "ما الفرص التي تهمّك؟", en: "What opportunities interest you?" },
  "onb.interestsDesc": {
    ar: "اختر نوعًا واحدًا أو أكثر، ومدنك المفضّلة.",
    en: "Pick one or more types, and your preferred cities.",
  },
  "onb.oppTypes": { ar: "أنواع الفرص", en: "Opportunity types" },
  "onb.prefCities": { ar: "المدن المفضّلة", en: "Preferred cities" },
  "onb.cvTitle": { ar: "ارفع سيرتك الذاتية", en: "Upload your CV" },
  "onb.cvDesc": {
    ar: "سيحلّلها سعي ويقترح تحسينات لرفع نسبة مطابقتك. يمكنك تخطّي هذه الخطوة وإضافتها لاحقًا.",
    en: "Saee will analyze it and suggest improvements to boost your match. You can skip and add it later.",
  },
  "onb.finish": { ar: "إنهاء والانتقال للوحة", en: "Finish and go to dashboard" },

  /* ---------- الفرص ---------- */
  "opps.title": { ar: "الفرص", en: "Opportunities" },
  "opps.matched": { ar: "مطابقة لك", en: "Matched for you" },
  "opps.resultsCount": { ar: "فرصة", en: "opportunities" },
  "opps.filters": { ar: "الفلاتر", en: "Filters" },
  "opps.clearFilters": { ar: "مسح الفلاتر", en: "Clear filters" },
  "opps.noResults": {
    ar: "لا توجد فرص مطابقة حاليًا. جرّب توسيع الفلاتر.",
    en: "No matching opportunities right now. Try widening your filters.",
  },
  "opps.deadline": { ar: "آخر موعد", en: "Deadline" },
  "opps.daysLeft": { ar: "يوم متبقٍّ", en: "days left" },

  /* ---------- لوحة التحكم ---------- */
  "dash.welcome": { ar: "أهلًا", en: "Welcome" },
  "dash.matchedOpps": { ar: "فرص مطابقة", en: "Matched opportunities" },
  "dash.savedOpps": { ar: "فرص محفوظة", en: "Saved opportunities" },
  "dash.readiness": { ar: "جاهزية ملفك", en: "Profile readiness" },
  "dash.topMatches": { ar: "أفضل الفرص لك", en: "Your top matches" },

  /* ---------- المساعد ---------- */
  "assistant.title": { ar: "مساعد سعي", en: "Saee Assistant" },
  "assistant.subtitle": {
    ar: "مساعد ذكي لإرشادك نحو الفرص المناسبة — للمعلومات الإرشادية فقط.",
    en: "A smart assistant to guide you to the right opportunities — for guidance only.",
  },
  "assistant.intro": {
    ar: "أهلًا بك في مساعد سعي 👋 أنا هنا لأساعدك على فهم فرصك ورفع جاهزيتك. اسألني عن أنسب الفرص لك، أو كيف تحسّن سيرتك، أو الفرق بين أنواع البرامج.",
    en: "Welcome to Saee Assistant 👋 I'm here to help you understand your opportunities and boost your readiness. Ask me about your best matches, how to improve your CV, or the difference between program types.",
  },
  "assistant.inputPlaceholder": { ar: "اكتب سؤالك هنا…", en: "Type your question here…" },
  "assistant.send": { ar: "إرسال", en: "Send" },

  /* ---------- إخلاء المسؤولية ---------- */
  "disclaimer.official": {
    ar: "سعي منصة مستقلة لا تدّعي أي ارتباط حكومي رسمي. تأكّد دائمًا وقدّم عبر الروابط الرسمية للجهات.",
    en: "Saee is an independent platform with no official government affiliation. Always verify and apply through employers' official links.",
  },
  "disclaimer.cv": {
    ar: "نحفظ بيانات سيرتك بخصوصية ولا نعرضها للعامة.",
    en: "We keep your CV data private and never expose it publicly.",
  },

  /* ---------- الملف الشخصي ---------- */
  "profile.edit": { ar: "تعديل الملف الشخصي", en: "Edit profile" },
  "profile.personalInfo": { ar: "المعلومات الشخصية", en: "Personal info" },
  "profile.academicInfo": { ar: "المعلومات الأكاديمية", en: "Academic info" },
  "profile.skillsLang": { ar: "المهارات واللغة", en: "Skills & language" },
  "profile.fullName": { ar: "الاسم الكامل", en: "Full name" },
  "profile.city": { ar: "المدينة", en: "City" },
  "profile.skills": { ar: "المهارات", en: "Skills" },
  "profile.englishLevel": { ar: "مستوى اللغة الإنجليزية", en: "English level" },
  "profile.headline": { ar: "الوصف المختصر", en: "Headline" },
  "profile.headlineHint": {
    ar: "مثال: طالبة هندسة كيميائية — السنة الرابعة",
    en: "e.g. Chemical engineering student — 4th year",
  },
  "profile.prefCities": { ar: "المدن المفضّلة", en: "Preferred cities" },
  "profile.commaHint": { ar: "افصل بينها بفاصلة", en: "Separate with commas" },
  "profile.major": { ar: "التخصص", en: "Major" },
  "profile.majorHint": { ar: "يُستخدم في مطابقة الفرص", en: "Used to match opportunities" },
  "profile.degreeLevel": { ar: "المستوى الدراسي", en: "Degree level" },
  "profile.gpa": { ar: "المعدل", en: "GPA" },
  "profile.gradDate": { ar: "تاريخ التخرّج المتوقع", en: "Expected graduation date" },
  "profile.availDate": { ar: "جاهز للعمل من", en: "Available from" },
  "profile.skillsHint": {
    ar: "افصل بينها بفاصلة — تُستخدم في المطابقة",
    en: "Separate with commas — used in matching",
  },
  "profile.universityHint": {
    ar: "اختر من القائمة لتفادي الأخطاء الإملائية",
    en: "Pick from the list to avoid spelling mistakes",
  },
  "profile.interestsTitle": { ar: "أنواع الفرص المهتم بها", en: "Opportunity types you're interested in" },
  "profile.trainingReqTitle": { ar: "متطلبات التدريب الجامعية", en: "University training requirements" },
  "profile.trainingReqLabel": { ar: "ملاحظات (اختياري)", en: "Notes (optional)" },
  "profile.trainingReqHint": {
    ar: "مثال: تتطلب الجامعة تدريبًا تعاونيًا لا تقل مدته عن 28 أسبوعًا.",
    en: "e.g. The university requires co-op training of at least 28 weeks.",
  },

  /* ---------- الصفحة الرئيسية (Landing) ---------- */
  "landing.heroBadge": {
    ar: "مطابقة ذكية بين سيرتك وأنسب الفرص",
    en: "Smart matching between your CV and the best opportunities",
  },
  "landing.heroTitle1": { ar: "من السيرة الذاتية", en: "From your CV" },
  "landing.heroTitleTo": { ar: "إلى", en: "to" },
  "landing.heroTitleHighlight": { ar: "الفرصة المناسبة", en: "the right opportunity" },
  "landing.heroDesc": {
    ar: "سعي منصة سعودية تجمع التدريب التعاوني، تمهير، برامج الخريجين، والوظائف الحكومية والخاصة في مكان واحد — وتخبرك بدقّة مدى مطابقتك لكل فرصة وما الذي ينقصك.",
    en: "Saee is a Saudi platform bringing co-op training, Tamheer, graduate programs, and government and private roles together — and tells you precisely how well you match each one and what you're missing.",
  },
  "landing.startNow": { ar: "ابدأ الآن", en: "Get started" },
  "landing.exploreOpps": { ar: "استكشف الفرص", en: "Explore opportunities" },
  "landing.trustVerified": { ar: "فرص موثّقة المصدر", en: "Source-verified opportunities" },
  "landing.trustFree": { ar: "مجاني للباحثين", en: "Free for job seekers" },
  "landing.matchedForYou": { ar: "فرص مطابقة لك", en: "Matched for you" },
  "landing.featuredOpps": { ar: "فرص مميّزة", en: "Featured opportunities" },
  "landing.comingSoon": { ar: "قريبًا", en: "Coming soon" },
  "opps.comingSoon": { ar: "قريبًا", en: "Coming soon" },
  "opps.openSoon": { ar: "يُفتح قريبًا", en: "Opening soon" },

  "landing.statOpps": { ar: "فرصة مهنية", en: "career opportunities" },
  "landing.statOrgs": { ar: "جهة موثّقة", en: "verified employers" },
  "landing.statSectors": { ar: "قطاعًا اقتصاديًا", en: "economic sectors" },
  "landing.statAccuracy": { ar: "% دقّة المطابقة", en: "% match accuracy" },

  "landing.featuresTitle": { ar: "كل ما تحتاجه لرحلتك المهنية", en: "Everything you need for your career journey" },
  "landing.featuresDesc": {
    ar: "تجربة هادئة ومركّزة تساعدك على البحث أقل والتقديم أذكى.",
    en: "A calm, focused experience that helps you search less and apply smarter.",
  },
  "landing.feat1Title": { ar: "مطابقة ذكية للسيرة", en: "Smart CV matching" },
  "landing.feat1Desc": {
    ar: "ارفع سيرتك ليحلّلها سعي ويطابقك مع الفرص، مع توضيح ما ينقصك بدقّة.",
    en: "Upload your CV so Saee analyzes it and matches you with opportunities, showing exactly what's missing.",
  },
  "landing.feat2Title": { ar: "فرص موثّقة المصدر", en: "Source-verified opportunities" },
  "landing.feat2Desc": {
    ar: "كل فرصة تحمل حالة تحقّق واضحة ورابطًا رسميًا — لا فرص وهمية.",
    en: "Every opportunity carries a clear verification status and an official link — no fake listings.",
  },
  "landing.feat3Title": { ar: "تدريب وبرامج خريجين", en: "Training & graduate programs" },
  "landing.feat3Desc": {
    ar: "تدريب تعاوني، تدريب صيفي، تمهير، وبرامج تطوير الخريجين في مكان واحد.",
    en: "Co-op training, summer training, Tamheer, and graduate development programs in one place.",
  },
  "landing.feat4Title": { ar: "حكومي وخاص وعسكري", en: "Government, private & military" },
  "landing.feat4Desc": {
    ar: "وظائف حكومية وشبه حكومية، كليات ووظائف عسكرية، وفرص القطاع الخاص.",
    en: "Government and semi-government roles, military colleges and jobs, and private-sector opportunities.",
  },

  "landing.catsTitle": { ar: "تصفّح حسب نوع الفرصة", en: "Browse by opportunity type" },
  "landing.catsDesc": {
    ar: "اختر المسار الأنسب لمرحلتك المهنية.",
    en: "Pick the path that best fits your career stage.",
  },

  "landing.howKicker": { ar: "ابحث أقل · قدّم أذكى", en: "Search less · apply smarter" },
  "landing.howTitle": { ar: "كيف يعمل سعي؟", en: "How does Saee work?" },
  "landing.step1Title": { ar: "ارفع سيرتك", en: "Upload your CV" },
  "landing.step1Desc": {
    ar: "يحلّل سعي سيرتك ويستخرج تخصصك ومهاراتك وخبراتك تلقائيًا.",
    en: "Saee analyzes your CV and extracts your major, skills, and experience automatically.",
  },
  "landing.step2Title": { ar: "احصل على مطابقة دقيقة", en: "Get a precise match" },
  "landing.step2Desc": {
    ar: "نعرض لك نسبة مطابقتك لكل فرصة وسبب الترشيح وما الذي ينقصك.",
    en: "We show your match score for each opportunity, why you're a fit, and what you're missing.",
  },
  "landing.step3Title": { ar: "قدّم بثقة", en: "Apply with confidence" },
  "landing.step3Desc": {
    ar: "حسّن ملفك حسب توصيات سعي، ثم قدّم عبر الروابط الرسمية للجهات.",
    en: "Improve your profile per Saee's recommendations, then apply via employers' official links.",
  },

  "landing.ctaBadge": { ar: "لجهات التوظيف", en: "For recruiters" },
  "landing.ctaTitle": {
    ar: "انشر فرصك أمام المواهب المناسبة",
    en: "Put your opportunities in front of the right talent",
  },
  "landing.ctaDesc": {
    ar: "أضف فرصك بسهولة، ودع سعي يطابقها مع المرشحين الأكثر ملاءمة. كل فرصة تمرّ بمراجعة قبل النشر لضمان الجودة والموثوقية.",
    en: "Post your opportunities easily and let Saee match them with the most suitable candidates. Every listing is reviewed before publishing to ensure quality and trust.",
  },
  "landing.ctaPanel": { ar: "لوحة جهة التوظيف", en: "Recruiter dashboard" },
  "landing.ctaAddOpp": { ar: "أضف فرصة", en: "Add an opportunity" },
} as const satisfies Record<string, Message>;

export type MessageKey = keyof typeof messages;
