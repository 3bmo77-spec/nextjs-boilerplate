import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";

/**
 * بطاقة لوحة التحكم — إحصائية/تصنيف قابل للنقر.
 */
export function DashboardCard({
  title,
  value,
  hint,
  icon,
  href,
  tone = "neutral",
}: {
  title: string;
  value: string | number;
  hint?: string;
  icon?: ReactNode;
  href?: string;
  tone?: "brand" | "gold" | "neutral" | "danger";
}) {
  const tones = {
    brand: "bg-brand-50 text-brand-700",
    gold: "bg-gold-100 text-gold-700",
    neutral: "bg-sand-100 text-ink-soft",
    danger: "bg-danger/10 text-danger",
  };

  const inner = (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-surface p-5 shadow-soft transition-all duration-200 hover:border-brand-200 hover:shadow-card">
      <div className="flex items-center justify-between">
        <span
          className={cn(
            "grid h-11 w-11 place-items-center rounded-xl",
            tones[tone]
          )}
        >
          {icon}
        </span>
        {href && (
          <ArrowLeft className="h-4 w-4 text-ink-muted transition-transform group-hover:-translate-x-0.5" />
        )}
      </div>
      <div className="mt-4">
        <div className="text-2xl font-extrabold text-ink tabular-nums">
          {value}
        </div>
        <div className="mt-0.5 text-sm font-bold text-ink-soft">{title}</div>
        {hint && <div className="mt-1 text-xs text-ink-muted">{hint}</div>}
      </div>
    </div>
  );

  if (href)
    return (
      <Link href={href} className="group block h-full">
        {inner}
      </Link>
    );
  return inner;
}
