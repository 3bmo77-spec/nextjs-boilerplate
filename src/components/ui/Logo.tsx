import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * شعار سعي الرسمي.
 * - على الخلفيات الفاتحة (variant="dark") يُعرض شعار العلامة الرسمي (PNG شفاف).
 * - على الخلفيات الداكنة (variant="light") يُعرض شعار نصي أبيض مع رمز المسار،
 *   لأن الشعار الرسمي بألوانه (أخضر/ذهبي) لا يظهر بوضوح فوق خلفية داكنة.
 * - في الأماكن الضيّقة (withWordmark={false}) يُعرض الرمز فقط.
 */
export function Logo({
  className,
  variant = "dark",
  withWordmark = true,
  href = "/",
}: {
  className?: string;
  variant?: "dark" | "light";
  withWordmark?: boolean;
  href?: string | null;
}) {
  let content: ReactNode;

  if (!withWordmark) {
    // رمز مضغوط فقط (للجوال/الأشرطة الضيّقة)
    content = (
      <span className={cn("inline-flex items-center", className)}>
        <Mark variant={variant} />
      </span>
    );
  } else if (variant === "light") {
    // خلفية داكنة — شعار نصي أبيض + رمز المسار
    content = (
      <span className={cn("inline-flex items-center gap-2.5", className)}>
        <Mark variant="light" />
        <span className="flex flex-col leading-none">
          <span className="text-2xl font-extrabold tracking-tight text-white">
            سعي
          </span>
          <span className="text-[10px] font-medium tracking-[0.25em] text-white/70">
            SAEE
          </span>
        </span>
      </span>
    );
  } else {
    // خلفية فاتحة — الشعار الرسمي للعلامة
    content = (
      <span className={cn("inline-flex items-center", className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo.png"
          alt="سعي | Saee"
          width={123}
          height={50}
          className="h-11 w-auto select-none"
          draggable={false}
        />
      </span>
    );
  }

  if (href === null) return content;
  return (
    <Link href={href} aria-label="سعي - الصفحة الرئيسية">
      {content}
    </Link>
  );
}

function Mark({ variant }: { variant: "dark" | "light" }) {
  const grad = variant === "light" ? "url(#g-light)" : "url(#g-dark)";
  return (
    <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-700 shadow-soft ring-1 ring-brand-800/20">
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden>
        <defs>
          <linearGradient id="g-dark" x1="0" y1="0" x2="24" y2="24">
            <stop stopColor="hsl(44 60% 80%)" />
            <stop offset="1" stopColor="hsl(38 54% 57%)" />
          </linearGradient>
          <linearGradient id="g-light" x1="0" y1="0" x2="24" y2="24">
            <stop stopColor="#fff" />
            <stop offset="1" stopColor="hsl(44 60% 85%)" />
          </linearGradient>
        </defs>
        {/* مسار سعي صاعد */}
        <path
          d="M4 16c3 0 4-2 6-5s3-5 6-5"
          stroke={grad}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M13 6h3.5V9.5"
          stroke={grad}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="4" cy="16" r="1.8" fill={grad} />
      </svg>
    </span>
  );
}
