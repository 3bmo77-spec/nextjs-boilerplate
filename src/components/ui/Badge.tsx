import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/** شارة عامة صغيرة */
export function Badge({
  children,
  className,
  icon,
}: {
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold",
        className
      )}
    >
      {icon}
      {children}
    </span>
  );
}

/** وسم (tag) خفيف */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-lg bg-sand-100 px-2.5 py-1 text-xs font-medium text-ink-soft">
      {children}
    </span>
  );
}
