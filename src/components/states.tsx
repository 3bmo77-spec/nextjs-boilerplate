import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** حالة فارغة أنيقة مع إرشاد */
export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-sand-50 px-6 py-14 text-center",
        className
      )}
    >
      {icon && (
        <div className="mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-brand-50 text-brand-600">
          {icon}
        </div>
      )}
      <h3 className="text-base font-extrabold text-ink">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-sm text-sm text-ink-muted">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

/** حالة تحميل بهيكل عظمي (skeleton) */
export function LoadingState({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-4" aria-busy aria-label="جارٍ التحميل">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="card-surface p-5">
          <div className="flex items-center gap-4">
            <div className="skeleton h-14 w-14 rounded-2xl" />
            <div className="flex-1 space-y-2.5">
              <div className="skeleton h-4 w-1/3 rounded-md" />
              <div className="skeleton h-3 w-2/3 rounded-md" />
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <div className="skeleton h-6 w-20 rounded-full" />
            <div className="skeleton h-6 w-24 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

/** شريط تقدّم */
export function ProgressBar({
  value,
  className,
  tone = "brand",
}: {
  value: number;
  className?: string;
  tone?: "brand" | "gold" | "success";
}) {
  const colors = {
    brand: "bg-brand-600",
    gold: "bg-gold-500",
    success: "bg-success",
  };
  return (
    <div
      className={cn(
        "h-2.5 w-full overflow-hidden rounded-full bg-sand-200",
        className
      )}
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn("h-full rounded-full transition-all duration-700", colors[tone])}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}
