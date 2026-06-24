import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { ShieldCheck } from "lucide-react";

const groups = [
  {
    title: "المنصة",
    links: [
      { href: "/opportunities", label: "استكشف الفرص" },
      { href: "/organizations", label: "الجهات" },
      { href: "/cv", label: "تحليل السيرة" },
      { href: "/assistant", label: "مساعد سعي" },
    ],
  },
  {
    title: "لجهات التوظيف",
    links: [
      { href: "/recruiter", label: "لوحة جهة التوظيف" },
      { href: "/recruiter/new-opportunity", label: "أضف فرصة" },
    ],
  },
  {
    title: "الحساب",
    links: [
      { href: "/login", label: "تسجيل الدخول" },
      { href: "/signup", label: "إنشاء حساب" },
      { href: "/settings", label: "الإعدادات" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container-app py-12">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-muted">
              سعي منصة سعودية تساعد الطلاب وحديثي التخرج على الوصول لأنسب الفرص
              عبر مطابقة ذكية بين السيرة الذاتية ومتطلبات الفرص.
            </p>
            <p className="mt-4 text-sm font-extrabold text-gold-700">
              فرص تستحق سعيك
            </p>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="text-sm font-extrabold text-ink">{g.title}</h4>
              <ul className="mt-3 space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-ink-muted transition-colors hover:text-brand-700"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl bg-sand-50 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
            <p className="text-xs leading-relaxed text-ink-muted">
              <span className="font-bold text-ink-soft">تنبيه مهم:</span> سعي
              منصة مستقلة لتجميع وترشيح الفرص، ولا يمثّل أي جهة حكومية أو خاصة
              رسميًا. تُعرض الفرص لأغراض إعلامية، ويجب دائمًا التحقّق والتقديم عبر
              الروابط والقنوات الرسمية للجهات. الفرص الموسومة بـ«موثّق» تعني توثيق
              المصدر فقط. سعي لا يطلب أي رسوم من الباحثين عن فرص.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-ink-muted sm:flex-row">
          <span>© {new Date().getFullYear()} سعي | Saee — جميع الحقوق محفوظة.</span>
          <div className="flex gap-5">
            <Link href="/settings" className="hover:text-brand-700">
              الخصوصية
            </Link>
            <Link href="/settings" className="hover:text-brand-700">
              الشروط
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
