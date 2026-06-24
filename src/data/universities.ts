/**
 * قائمة الجامعات والكليات — سعودية وأمريكية — بالعربية والإنجليزية.
 *
 * تُستخدم في قائمة منسدلة قابلة للبحث (combobox) بدل الإدخال الحر، لتفادي
 * الأخطاء الإملائية واختصارات أسماء الجامعات. لكل عنصر اسم عربي وإنجليزي،
 * فتعمل القائمة في الوضعين. يُسمح أيضًا بإدخال «أخرى» يدويًا كحل أخير.
 */

export type UniversityGroup =
  | "sa_public"
  | "sa_private"
  | "sa_technical"
  | "sa_military"
  | "us";

export interface University {
  ar: string;
  en: string;
  group: UniversityGroup;
}

export const universityGroupLabels: Record<
  UniversityGroup,
  { ar: string; en: string }
> = {
  sa_public: { ar: "جامعات حكومية سعودية", en: "Saudi Public Universities" },
  sa_private: {
    ar: "جامعات وكليات أهلية سعودية",
    en: "Saudi Private Universities & Colleges",
  },
  sa_technical: {
    ar: "كليات تقنية ومعاهد",
    en: "Technical Colleges & Institutes",
  },
  sa_military: { ar: "كليات عسكرية وأمنية", en: "Military & Security Colleges" },
  us: { ar: "جامعات أمريكية", en: "U.S. Universities" },
};

/* ------------------------- جامعات حكومية سعودية ------------------------- */
const saPublic: University[] = [
  { ar: "جامعة الملك سعود", en: "King Saud University", group: "sa_public" },
  { ar: "جامعة الملك عبدالعزيز", en: "King Abdulaziz University", group: "sa_public" },
  {
    ar: "جامعة الملك فهد للبترول والمعادن",
    en: "King Fahd University of Petroleum and Minerals",
    group: "sa_public",
  },
  { ar: "جامعة الملك فيصل", en: "King Faisal University", group: "sa_public" },
  { ar: "جامعة الملك خالد", en: "King Khalid University", group: "sa_public" },
  {
    ar: "جامعة الإمام محمد بن سعود الإسلامية",
    en: "Imam Mohammad Ibn Saud Islamic University",
    group: "sa_public",
  },
  {
    ar: "الجامعة الإسلامية بالمدينة المنورة",
    en: "Islamic University of Madinah",
    group: "sa_public",
  },
  { ar: "جامعة أم القرى", en: "Umm Al-Qura University", group: "sa_public" },
  {
    ar: "جامعة الإمام عبدالرحمن بن فيصل",
    en: "Imam Abdulrahman Bin Faisal University",
    group: "sa_public",
  },
  {
    ar: "جامعة الأميرة نورة بنت عبدالرحمن",
    en: "Princess Nourah bint Abdulrahman University",
    group: "sa_public",
  },
  { ar: "جامعة القصيم", en: "Qassim University", group: "sa_public" },
  { ar: "جامعة طيبة", en: "Taibah University", group: "sa_public" },
  { ar: "جامعة الطائف", en: "Taif University", group: "sa_public" },
  { ar: "جامعة حائل", en: "University of Ha'il", group: "sa_public" },
  { ar: "جامعة جازان", en: "Jazan University", group: "sa_public" },
  { ar: "جامعة نجران", en: "Najran University", group: "sa_public" },
  { ar: "جامعة الباحة", en: "Al-Baha University", group: "sa_public" },
  {
    ar: "جامعة الحدود الشمالية",
    en: "Northern Border University",
    group: "sa_public",
  },
  { ar: "جامعة تبوك", en: "University of Tabuk", group: "sa_public" },
  { ar: "جامعة الجوف", en: "Jouf University", group: "sa_public" },
  { ar: "جامعة شقراء", en: "Shaqra University", group: "sa_public" },
  { ar: "جامعة المجمعة", en: "Majmaah University", group: "sa_public" },
  {
    ar: "جامعة الأمير سطام بن عبدالعزيز",
    en: "Prince Sattam bin Abdulaziz University",
    group: "sa_public",
  },
  { ar: "جامعة جدة", en: "University of Jeddah", group: "sa_public" },
  { ar: "جامعة بيشة", en: "University of Bisha", group: "sa_public" },
  { ar: "جامعة حفر الباطن", en: "University of Hafr Al Batin", group: "sa_public" },
  {
    ar: "الجامعة السعودية الإلكترونية",
    en: "Saudi Electronic University",
    group: "sa_public",
  },
  {
    ar: "جامعة الملك سعود بن عبدالعزيز للعلوم الصحية",
    en: "King Saud bin Abdulaziz University for Health Sciences",
    group: "sa_public",
  },
  {
    ar: "جامعة الملك عبدالله للعلوم والتقنية (كاوست)",
    en: "King Abdullah University of Science and Technology (KAUST)",
    group: "sa_public",
  },
];

/* --------------------- جامعات وكليات أهلية سعودية --------------------- */
const saPrivate: University[] = [
  { ar: "جامعة الفيصل", en: "Alfaisal University", group: "sa_private" },
  { ar: "جامعة الأمير سلطان", en: "Prince Sultan University", group: "sa_private" },
  {
    ar: "جامعة الأمير محمد بن فهد",
    en: "Prince Mohammad Bin Fahd University",
    group: "sa_private",
  },
  { ar: "جامعة اليمامة", en: "Al Yamamah University", group: "sa_private" },
  { ar: "جامعة دار العلوم", en: "Dar Al Uloom University", group: "sa_private" },
  { ar: "جامعة عفت", en: "Effat University", group: "sa_private" },
  { ar: "جامعة دار الحكمة", en: "Dar Al-Hekma University", group: "sa_private" },
  { ar: "الجامعة العربية المفتوحة", en: "Arab Open University", group: "sa_private" },
  { ar: "جامعة رياض العلم", en: "Riyadh Elm University", group: "sa_private" },
  {
    ar: "جامعة سليمان الراجحي",
    en: "Sulaiman Al Rajhi University",
    group: "sa_private",
  },
  { ar: "جامعة المعرفة", en: "Almaarefa University", group: "sa_private" },
  { ar: "جامعة فهد بن سلطان", en: "Fahad Bin Sultan University", group: "sa_private" },
  { ar: "كلية البترجي الطبية", en: "Batterjee Medical College", group: "sa_private" },
  {
    ar: "كلية الفقيه للعلوم الطبية",
    en: "Fakeeh College for Medical Sciences",
    group: "sa_private",
  },
  {
    ar: "كلية ابن سينا الأهلية",
    en: "Ibn Sina National College",
    group: "sa_private",
  },
  { ar: "كليات رؤية", en: "Vision Colleges", group: "sa_private" },
  { ar: "كلية الجبيل الجامعية", en: "Jubail University College", group: "sa_private" },
  { ar: "كلية ينبع الجامعية", en: "Yanbu University College", group: "sa_private" },
];

/* ----------------------- كليات تقنية ومعاهد ----------------------- */
const saTechnical: University[] = [
  {
    ar: "المؤسسة العامة للتدريب التقني والمهني",
    en: "Technical and Vocational Training Corporation (TVTC)",
    group: "sa_technical",
  },
  { ar: "الكلية التقنية", en: "College of Technology", group: "sa_technical" },
  {
    ar: "المعهد التقني للتدريب",
    en: "Technical Training Institute",
    group: "sa_technical",
  },
  {
    ar: "معهد الإدارة العامة",
    en: "Institute of Public Administration (IPA)",
    group: "sa_technical",
  },
  {
    ar: "الكلية التقنية العالمية",
    en: "Global College of Technology",
    group: "sa_technical",
  },
];

/* ----------------------- كليات عسكرية وأمنية ----------------------- */
const saMilitary: University[] = [
  {
    ar: "كلية الملك عبدالعزيز الحربية",
    en: "King Abdulaziz Military Academy",
    group: "sa_military",
  },
  {
    ar: "كلية الملك فيصل الجوية",
    en: "King Faisal Air Academy",
    group: "sa_military",
  },
  {
    ar: "كلية الملك خالد العسكرية",
    en: "King Khalid Military College",
    group: "sa_military",
  },
  {
    ar: "كلية الملك فهد الأمنية",
    en: "King Fahd Security College",
    group: "sa_military",
  },
  {
    ar: "كلية الملك فهد البحرية",
    en: "King Fahd Naval Academy",
    group: "sa_military",
  },
];

/* ------------------------- جامعات أمريكية ------------------------- */
const us: University[] = [
  { ar: "معهد ماساتشوستس للتقنية (MIT)", en: "Massachusetts Institute of Technology (MIT)", group: "us" },
  { ar: "جامعة ستانفورد", en: "Stanford University", group: "us" },
  { ar: "جامعة هارفارد", en: "Harvard University", group: "us" },
  { ar: "معهد كاليفورنيا للتقنية (Caltech)", en: "California Institute of Technology (Caltech)", group: "us" },
  { ar: "جامعة برينستون", en: "Princeton University", group: "us" },
  { ar: "جامعة ييل", en: "Yale University", group: "us" },
  { ar: "جامعة كولومبيا", en: "Columbia University", group: "us" },
  { ar: "جامعة شيكاغو", en: "University of Chicago", group: "us" },
  { ar: "جامعة بنسلفانيا", en: "University of Pennsylvania", group: "us" },
  { ar: "جامعة كورنيل", en: "Cornell University", group: "us" },
  { ar: "جامعة جونز هوبكنز", en: "Johns Hopkins University", group: "us" },
  { ar: "جامعة نورث وسترن", en: "Northwestern University", group: "us" },
  { ar: "جامعة ديوك", en: "Duke University", group: "us" },
  { ar: "جامعة براون", en: "Brown University", group: "us" },
  { ar: "جامعة دارتموث", en: "Dartmouth College", group: "us" },
  { ar: "جامعة فاندربيلت", en: "Vanderbilt University", group: "us" },
  { ar: "جامعة رايس", en: "Rice University", group: "us" },
  { ar: "جامعة كارنيجي ميلون", en: "Carnegie Mellon University", group: "us" },
  { ar: "جامعة كاليفورنيا، بيركلي", en: "University of California, Berkeley", group: "us" },
  { ar: "جامعة كاليفورنيا، لوس أنجلوس (UCLA)", en: "University of California, Los Angeles (UCLA)", group: "us" },
  { ar: "جامعة كاليفورنيا، سان دييغو (UCSD)", en: "University of California, San Diego", group: "us" },
  { ar: "جامعة ميشيغان", en: "University of Michigan", group: "us" },
  { ar: "جامعة نيويورك (NYU)", en: "New York University (NYU)", group: "us" },
  { ar: "جامعة جنوب كاليفورنيا (USC)", en: "University of Southern California (USC)", group: "us" },
  { ar: "معهد جورجيا للتقنية", en: "Georgia Institute of Technology", group: "us" },
  { ar: "جامعة تكساس في أوستن", en: "University of Texas at Austin", group: "us" },
  { ar: "جامعة واشنطن", en: "University of Washington", group: "us" },
  { ar: "جامعة بيردو", en: "Purdue University", group: "us" },
  { ar: "جامعة إلينوي في أوربانا-شامبين", en: "University of Illinois Urbana-Champaign", group: "us" },
  { ar: "جامعة ويسكونسن-ماديسون", en: "University of Wisconsin-Madison", group: "us" },
  { ar: "جامعة فلوريدا", en: "University of Florida", group: "us" },
  { ar: "جامعة ولاية بنسلفانيا", en: "Pennsylvania State University", group: "us" },
  { ar: "جامعة ولاية أوهايو", en: "Ohio State University", group: "us" },
  { ar: "جامعة بوسطن", en: "Boston University", group: "us" },
  { ar: "جامعة نورث إيسترن", en: "Northeastern University", group: "us" },
  { ar: "جامعة ماريلاند", en: "University of Maryland", group: "us" },
  { ar: "جامعة تكساس إيه آند إم", en: "Texas A&M University", group: "us" },
  { ar: "معهد فرجينيا للتقنية", en: "Virginia Tech", group: "us" },
  { ar: "جامعة ولاية أريزونا", en: "Arizona State University", group: "us" },
  { ar: "جامعة مينيسوتا", en: "University of Minnesota", group: "us" },
  { ar: "جامعة كولورادو بولدر", en: "University of Colorado Boulder", group: "us" },
  { ar: "جامعة نورث كارولينا في تشابل هيل", en: "University of North Carolina at Chapel Hill", group: "us" },
  { ar: "جامعة جورجتاون", en: "Georgetown University", group: "us" },
  { ar: "جامعة إيموري", en: "Emory University", group: "us" },
  { ar: "جامعة نوتردام", en: "University of Notre Dame", group: "us" },
  { ar: "جامعة واشنطن في سانت لويس", en: "Washington University in St. Louis", group: "us" },
];

/** كل الجامعات في قائمة واحدة (بالترتيب: سعودية ثم أمريكية). */
export const universities: University[] = [
  ...saPublic,
  ...saPrivate,
  ...saTechnical,
  ...saMilitary,
  ...us,
];

/** بحث مرن بالعربية أو الإنجليزية (يتجاهل حالة الأحرف). */
export function searchUniversities(query: string, limit = 30): University[] {
  const q = query.trim().toLowerCase();
  if (!q) return universities.slice(0, limit);
  return universities
    .filter(
      (u) => u.ar.toLowerCase().includes(q) || u.en.toLowerCase().includes(q)
    )
    .slice(0, limit);
}
