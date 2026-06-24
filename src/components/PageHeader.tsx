import type { ReactNode } from "react";

/** ترويسة داخلية للصفحة */
export function PageHeader({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">{title}</h1>
        {subtitle && (
          <p className="mt-1.5 text-sm text-ink-soft sm:text-base">{subtitle}</p>
        )}
      </div>
      {action}
    </div>
  );
}
