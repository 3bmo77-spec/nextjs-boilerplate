"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { seekerNav } from "./nav";
import { ShieldCheck } from "lucide-react";
import { useT } from "@/lib/i18n/locale";

/** الشريط الجانبي للتنقّل (سطح المكتب فقط) */
export function SidebarNavigation() {
  const pathname = usePathname();
  const t = useT();

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-l border-border bg-surface lg:flex">
      <div className="flex h-16 items-center px-6">
        <Logo />
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {seekerNav.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition-colors",
                active
                  ? "bg-brand-50 text-brand-700"
                  : "text-ink-soft hover:bg-sand-100 hover:text-ink"
              )}
            >
              <item.icon
                className={cn(
                  "h-5 w-5 shrink-0",
                  active ? "text-brand-600" : "text-ink-muted"
                )}
              />
              {t(item.labelKey)}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <div className="rounded-xl bg-brand-50 p-3.5">
          <div className="flex items-center gap-2 text-brand-800">
            <ShieldCheck className="h-4 w-4" />
            <span className="text-xs font-extrabold">{t("nav.safetyTitle")}</span>
          </div>
          <p className="mt-1.5 text-[11px] leading-relaxed text-brand-800/80">
            {t("nav.safetyBody")}
          </p>
        </div>
      </div>
    </aside>
  );
}
