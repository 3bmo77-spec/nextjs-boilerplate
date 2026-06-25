"use client";

import Link from "next/link";
import { useState } from "react";
import { Bell, Search, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { NotificationCard } from "@/components/NotificationCard";
import { LanguageToggle } from "@/components/LanguageToggle";
import { notifications } from "@/data/activity";
import { useProfile } from "@/lib/profile-store";
import { useT } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";

/**
 * الترويسة العلوية لصفحات التطبيق — بحث سريع، إشعارات، وملف المستخدم.
 */
export function PremiumHeader({ title }: { title?: string }) {
  const { profile } = useProfile();
  const t = useT();
  const [openNotif, setOpenNotif] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;
  const initials =
    profile.fullName
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("") || "👤";
  const firstName = profile.fullName.split(" ")[0] || t("nav.account");

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur-lg">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
        {/* يمين: الشعار على الجوال / العنوان على سطح المكتب */}
        <div className="flex items-center gap-3">
          <div className="lg:hidden">
            <Logo withWordmark={false} />
          </div>
          {title && (
            <h1 className="hidden text-lg font-extrabold text-ink lg:block">
              {title}
            </h1>
          )}
        </div>

        {/* وسط: بحث سريع */}
        <Link
          href="/opportunities"
          className="mx-auto hidden max-w-md flex-1 items-center gap-2 rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-ink-muted transition-colors hover:border-brand-200 md:flex"
        >
          <Search className="h-4 w-4" />
          {t("header.searchPlaceholder")}
        </Link>

        {/* يسار: لغة + إشعارات + ملف */}
        <div className="flex items-center gap-2">
          <LanguageToggle variant="compact" />
          <div className="relative">
            <button
              onClick={() => setOpenNotif((o) => !o)}
              className="relative grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface text-ink-soft transition-colors hover:bg-sand-50"
              aria-label={t("header.notifications")}
            >
              <Bell className="h-5 w-5" />
              {unread > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-brand-600 text-[10px] font-extrabold text-white">
                  {unread}
                </span>
              )}
            </button>

            {openNotif && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setOpenNotif(false)}
                />
                <div className="absolute left-0 top-12 z-50 w-[min(92vw,380px)] origin-top-left animate-fade-up rounded-2xl border border-border bg-surface p-3 shadow-lift">
                  <div className="mb-2 flex items-center justify-between px-1">
                    <span className="text-sm font-extrabold text-ink">
                      {t("header.notifications")}
                    </span>
                    <button
                      onClick={() => setOpenNotif(false)}
                      className="text-ink-muted hover:text-ink"
                      aria-label={t("common.close")}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="max-h-[60vh] space-y-2 overflow-y-auto">
                    {notifications.slice(0, 5).map((n) => (
                      <NotificationCard key={n.id} n={n} />
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          <Link
            href="/profile"
            className="flex items-center gap-2 rounded-xl border border-border bg-surface py-1 pe-3 ps-1 transition-colors hover:bg-sand-50"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-700 text-xs font-extrabold text-white">
              {initials}
            </span>
            <span className="hidden text-sm font-bold text-ink sm:block">
              {firstName}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
