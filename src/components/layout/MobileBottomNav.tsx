"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { mobileNav } from "./nav";
import { useT } from "@/lib/i18n/locale";

/** شريط التنقّل السفلي (الجوال فقط) — تجربة شبيهة بالتطبيق */
export function MobileBottomNav() {
  const pathname = usePathname();
  const t = useT();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 backdrop-blur-lg lg:hidden">
      <div className="mx-auto flex max-w-md items-stretch justify-around px-2 pb-[env(safe-area-inset-bottom)]">
        {mobileNav.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-1 flex-col items-center gap-1 py-2.5"
            >
              <span
                className={cn(
                  "grid h-9 w-12 place-items-center rounded-xl transition-colors",
                  active ? "bg-brand-50" : "bg-transparent"
                )}
              >
                <item.icon
                  className={cn(
                    "h-5 w-5",
                    active ? "text-brand-700" : "text-ink-muted"
                  )}
                />
              </span>
              <span
                className={cn(
                  "text-[10px] font-bold",
                  active ? "text-brand-700" : "text-ink-muted"
                )}
              >
                {t(item.labelKey)}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
