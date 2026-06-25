/**
 * تصنيفات مشتركة: المدن السعودية والتخصصات الجامعية — ثنائية اللغة.
 * القيمة المخزّنة دائمًا بالعربية (لتطابق بيانات الفرص)، والعرض حسب اللغة.
 */
export interface Bilingual {
  ar: string;
  en: string;
}

/** المدن والمحافظات السعودية الرئيسية (موزّعة على المناطق) */
export const saudiCities: Bilingual[] = [
  { ar: "الرياض", en: "Riyadh" },
  { ar: "جدة", en: "Jeddah" },
  { ar: "مكة المكرمة", en: "Makkah" },
  { ar: "المدينة المنورة", en: "Madinah" },
  { ar: "الدمام", en: "Dammam" },
  { ar: "الخبر", en: "Khobar" },
  { ar: "الظهران", en: "Dhahran" },
  { ar: "الجبيل", en: "Jubail" },
  { ar: "الأحساء", en: "Al-Ahsa" },
  { ar: "القطيف", en: "Qatif" },
  { ar: "حفر الباطن", en: "Hafar Al-Batin" },
  { ar: "ينبع", en: "Yanbu" },
  { ar: "الطائف", en: "Taif" },
  { ar: "تبوك", en: "Tabuk" },
  { ar: "بريدة", en: "Buraidah" },
  { ar: "عنيزة", en: "Unaizah" },
  { ar: "حائل", en: "Hail" },
  { ar: "أبها", en: "Abha" },
  { ar: "خميس مشيط", en: "Khamis Mushait" },
  { ar: "نجران", en: "Najran" },
  { ar: "جازان", en: "Jazan" },
  { ar: "الباحة", en: "Al-Baha" },
  { ar: "عرعر", en: "Arar" },
  { ar: "سكاكا", en: "Sakaka" },
  { ar: "القريات", en: "Qurayyat" },
  { ar: "نيوم", en: "NEOM" },
  { ar: "رابغ", en: "Rabigh" },
  { ar: "الخرج", en: "Al-Kharj" },
  { ar: "عن بُعد", en: "Remote" },
];

/** التخصصات الجامعية الشائعة (هندسية، حاسب، أعمال، صحة، علوم، إنسانيات) */
export const majors: Bilingual[] = [
  { ar: "الهندسة الكيميائية", en: "Chemical Engineering" },
  { ar: "الهندسة الميكانيكية", en: "Mechanical Engineering" },
  { ar: "الهندسة الكهربائية", en: "Electrical Engineering" },
  { ar: "الهندسة المدنية", en: "Civil Engineering" },
  { ar: "الهندسة الصناعية", en: "Industrial Engineering" },
  { ar: "هندسة البترول", en: "Petroleum Engineering" },
  { ar: "هندسة الحاسب", en: "Computer Engineering" },
  { ar: "الهندسة المعمارية", en: "Architecture" },
  { ar: "الهندسة البيئية", en: "Environmental Engineering" },
  { ar: "هندسة الاتصالات", en: "Telecommunications Engineering" },
  { ar: "علوم الحاسب", en: "Computer Science" },
  { ar: "هندسة البرمجيات", en: "Software Engineering" },
  { ar: "نظم المعلومات", en: "Information Systems" },
  { ar: "تقنية المعلومات", en: "Information Technology" },
  { ar: "علم البيانات", en: "Data Science" },
  { ar: "الذكاء الاصطناعي", en: "Artificial Intelligence" },
  { ar: "الأمن السيبراني", en: "Cybersecurity" },
  { ar: "إدارة الأعمال", en: "Business Administration" },
  { ar: "المالية", en: "Finance" },
  { ar: "المحاسبة", en: "Accounting" },
  { ar: "الاقتصاد", en: "Economics" },
  { ar: "التسويق", en: "Marketing" },
  { ar: "إدارة الموارد البشرية", en: "Human Resources" },
  { ar: "سلاسل الإمداد واللوجستيات", en: "Supply Chain & Logistics" },
  { ar: "القانون", en: "Law" },
  { ar: "العلاقات العامة والإعلام", en: "PR & Media" },
  { ar: "الطب البشري", en: "Medicine" },
  { ar: "طب الأسنان", en: "Dentistry" },
  { ar: "الصيدلة", en: "Pharmacy" },
  { ar: "التمريض", en: "Nursing" },
  { ar: "العلوم الصحية التطبيقية", en: "Applied Health Sciences" },
  { ar: "الأحياء", en: "Biology" },
  { ar: "الكيمياء", en: "Chemistry" },
  { ar: "الفيزياء", en: "Physics" },
  { ar: "الرياضيات", en: "Mathematics" },
  { ar: "الإحصاء", en: "Statistics" },
  { ar: "العمارة وتخطيط المدن", en: "Urban Planning" },
  { ar: "التصميم الجرافيكي", en: "Graphic Design" },
  { ar: "اللغات والترجمة", en: "Languages & Translation" },
  { ar: "التعليم", en: "Education" },
  { ar: "السياسات العامة", en: "Public Policy" },
];

/** عرض القيمة بلغة الواجهة (القيمة المخزّنة عربية دائمًا) */
export function displayBilingual(value: string, lang: "ar" | "en", list: Bilingual[]): string {
  if (lang === "ar") return value;
  return list.find((x) => x.ar === value)?.en ?? value;
}
