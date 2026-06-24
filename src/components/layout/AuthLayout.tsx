import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/ui/Logo";
import { ShieldCheck, Sparkles, GraduationCap } from "lucide-react";

/**
 * تخطيط صفحات المصادقة — لوحة هوية فاخرة + نموذج نظيف.
 */
export function AuthLayout({
  children,
  title,
  subtitle,
}: {
  children: ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* اللوحة البصرية */}
      <div className="relative hidden overflow-hidden brand-gradient lg:block">
        <div className="dotted-grid absolute inset-0 opacity-10" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Logo variant="light" />
          <div>
            <h2 className="text-4xl font-extrabold leading-tight text-white">
              فرص تستحق
              <br />
              سعيك
            </h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-white/80">
              انضم إلى آلاف الطلاب وحديثي التخرج الذين يجدون فرصهم المناسبة عبر
              مطابقة سعي الذكية.
            </p>
            <ul className="mt-8 space-y-3">
              {[
                { icon: Sparkles, t: "مطابقة ذكية بين سيرتك والفرص" },
                { icon: ShieldCheck, t: "فرص موثّقة المصدر بروابط رسمية" },
                { icon: GraduationCap, t: "تدريب، تمهير، وبرامج خريجين" },
              ].map((f) => (
                <li key={f.t} className="flex items-center gap-3 text-white/90">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/15">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-bold">{f.t}</span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} سعي | Saee
          </p>
        </div>
      </div>

      {/* النموذج */}
      <div className="flex flex-col bg-background">
        <div className="flex items-center justify-between p-6 lg:hidden">
          <Logo />
          <Link href="/" className="text-sm font-bold text-ink-muted">
            الرئيسية
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center px-6 py-10">
          <div className="w-full max-w-md">
            <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">
              {title}
            </h1>
            <p className="mt-2 text-sm text-ink-soft">{subtitle}</p>
            <div className="mt-8">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
