"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { ArrowLeftRight, type LucideIcon } from "lucide-react";

export interface ConsoleNavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
}

/**
 * هيكل لوحات التحكّم (جهة التوظيف / المشرف).
 * شريط جانبي مستقل + ترويسة، بطابع «أداة عمل» هادئ يختلف عن واجهة الباحث.
 */
export function ConsoleShell({
  children,
  nav,
  roleLabel,
  roleBadge,
  userName,
}: {
  children: ReactNode;
  nav: ConsoleNavItem[];
  roleLabel: string;
  roleBadge: string;
  userName: string;
}) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-l border-border bg-surface lg:flex">
        <div className="flex h-16 items-center px-6">
          <Logo />
        </div>
        <div className="px-4 pb-2">
          <span className="inline-flex items-center rounded-lg bg-brand-50 px-2.5 py-1 text-xs font-extrabold text-brand-700">
            {roleBadge}
          </span>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
          {nav.map((item) => {
            const active = item.exact
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(item.href + "/");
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
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-border p-3">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold text-ink-soft transition-colors hover:bg-sand-100 hover:text-ink"
          >
            <ArrowLeftRight className="h-5 w-5 text-ink-muted" />
            العودة لواجهة الباحث
          </Link>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-lg">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="lg:hidden">
                <Logo withWordmark={false} />
              </div>
              <h1 className="text-base font-extrabold text-ink sm:text-lg">
                {roleLabel}
              </h1>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-border bg-surface py-1 pe-3 ps-1">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-700 text-xs font-extrabold text-white">
                {userName.charAt(0)}
              </span>
              <span className="hidden text-sm font-bold text-ink sm:block">
                {userName}
              </span>
            </div>
          </div>
          {/* تنقّل أفقي على الجوال */}
          <nav className="flex gap-1 overflow-x-auto border-t border-border px-3 py-2 lg:hidden">
            {nav.map((item) => {
              const active = item.exact
                ? pathname === item.href
                : pathname === item.href ||
                  pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-bold transition-colors",
                    active
                      ? "bg-brand-50 text-brand-700"
                      : "text-ink-soft hover:bg-sand-100"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </header>

        <main className="flex-1 px-4 pb-12 pt-6 sm:px-6 lg:px-8">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
