"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useT } from "@/lib/i18n/locale";
import type { MessageKey } from "@/lib/i18n/messages";

const links: { href: string; key: MessageKey }[] = [
  { href: "/opportunities", key: "nav.opportunities" },
  { href: "/organizations", key: "nav.organizations" },
  { href: "/#how", key: "nav.howItWorks" },
  { href: "/recruiter", key: "nav.forRecruiters" },
];

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  const t = useT();

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-lg">
      <div className="container-app flex h-16 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-bold text-ink-soft transition-colors hover:text-brand-700"
            >
              {t(l.key)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LanguageToggle variant="compact" />
          <ButtonLink href="/login" variant="ghost" size="sm">
            {t("auth.login")}
          </ButtonLink>
          <ButtonLink href="/signup" variant="primary" size="sm">
            {t("auth.start")}
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle variant="compact" />
          <button
            className="grid h-10 w-10 place-items-center rounded-xl border border-border"
            onClick={() => setOpen((o) => !o)}
            aria-label={t("common.menu")}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-border bg-surface md:hidden">
          <nav className="container-app flex flex-col py-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-sm font-bold text-ink-soft hover:bg-sand-100"
              >
                {t(l.key)}
              </Link>
            ))}
            <div className="mt-2 flex gap-2">
              <ButtonLink href="/login" variant="outline" size="sm" fullWidth>
                {t("auth.loginShort")}
              </ButtonLink>
              <ButtonLink href="/signup" variant="primary" size="sm" fullWidth>
                {t("auth.start")}
              </ButtonLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
