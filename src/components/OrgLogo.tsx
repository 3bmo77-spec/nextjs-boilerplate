import { cn } from "@/lib/utils";

/**
 * شعار نائب للجهة — مربع ملوّن بأحرف مختصرة.
 * بديل بصري أنيق لحين توفّر الشعارات الرسمية (تُضاف لاحقًا عبر CDN/تخزين).
 */
export function OrgLogo({
  text,
  color,
  size = "md",
  className,
}: {
  text: string;
  color: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dims =
    size === "sm"
      ? "h-10 w-10 text-sm rounded-xl"
      : size === "lg"
      ? "h-20 w-20 text-2xl rounded-2xl"
      : "h-14 w-14 text-lg rounded-2xl";
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center font-extrabold text-white shadow-soft ring-1 ring-black/5",
        dims,
        className
      )}
      style={{ backgroundColor: color }}
      aria-hidden
    >
      {text}
    </span>
  );
}
