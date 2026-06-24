"use client";

import { Languages } from "lucide-react";
import { useLocale } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils";

/**
 * زر تبديل اللغة (عربي/إنجليزي). يقلب اتجاه الصفحة فورًا ويحفظ التفضيل.
 * variant="pill" للترويسات، variant="compact" للأماكن الضيقة.
 */
export function LanguageToggle({
  variant = "pill",
  className,
}: {
  variant?: "pill" | "compact";
  className?: string;
}) {
  const { lang, toggle } = useLocale();
  // النص يعرض اللغة التي سننتقل إليها
  const next = lang === "ar" ? "EN" : "ع";
  const aria = lang === "ar" ? "Switch to English" : "التبديل إلى العربية";

  if (variant === "compact") {
    return (
      <button
        onClick={toggle}
        aria-label={aria}
        title={aria}
        className={cn(
          "grid h-10 w-10 place-items-center rounded-xl border border-border bg-surface text-sm font-extrabold text-ink-soft transition-colors hover:bg-sand-50",
          className
        )}
      >
        {next}
      </button>
    );
  }

  return (
    <button
      onClick={toggle}
      aria-label={aria}
      title={aria}
      className={cn(
        "flex items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-2 text-sm font-bold text-ink-soft transition-colors hover:bg-sand-50",
        className
      )}
    >
      <Languages className="h-4 w-4" />
      <span>{next}</span>
    </button>
  );
}
