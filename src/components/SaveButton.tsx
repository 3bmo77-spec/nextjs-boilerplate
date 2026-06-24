"use client";

import { useState } from "react";
import { Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * زر حفظ تفاعلي (MVP — حالة محلية).
 * في الإنتاج يُربط بـ API/قاعدة البيانات لحفظ الفرصة للمستخدم.
 */
export function SaveButton({
  initialSaved = false,
  size = "md",
  label = false,
}: {
  initialSaved?: boolean;
  size?: "sm" | "md";
  label?: boolean;
}) {
  const [saved, setSaved] = useState(initialSaved);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setSaved((s) => !s);
      }}
      aria-pressed={saved}
      aria-label={saved ? "إزالة من المحفوظات" : "حفظ الفرصة"}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-xl border font-bold transition-colors",
        size === "sm" ? "h-9 px-3 text-sm" : "h-11 px-4 text-sm",
        saved
          ? "border-brand-200 bg-brand-50 text-brand-700"
          : "border-border bg-surface text-ink-soft hover:bg-sand-50"
      )}
    >
      <Bookmark className={cn("h-4 w-4", saved && "fill-brand-600 text-brand-600")} />
      {label && (saved ? "محفوظة" : "حفظ")}
    </button>
  );
}
