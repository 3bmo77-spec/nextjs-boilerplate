import { cn } from "@/lib/utils";
import {
  criterionStatusLabels,
  criterionStatusStyles,
} from "@/lib/labels";
import type { MatchCriterion } from "@/lib/types";
import { CheckCircle2, AlertCircle, MinusCircle, XCircle } from "lucide-react";

const icons = {
  match: CheckCircle2,
  partial: AlertCircle,
  missing: MinusCircle,
  mismatch: XCircle,
};

/**
 * تفصيل المطابقة — يعرض كل معيار وحالته وملاحظته.
 * يجعل نتيجة الذكاء الاصطناعي «قابلة للتفسير» وليست صندوقًا مغلقًا.
 */
export function MatchBreakdown({ criteria }: { criteria: MatchCriterion[] }) {
  return (
    <ul className="divide-y divide-border">
      {criteria.map((c) => {
        const style = criterionStatusStyles[c.status];
        const Icon = icons[c.status];
        return (
          <li key={c.key} className="flex items-start gap-3 py-3.5">
            <span
              className={cn(
                "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg",
                style.bg,
                style.text
              )}
            >
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-ink">{c.label}</span>
                <span className={cn("text-xs font-bold", style.text)}>
                  {criterionStatusLabels[c.status]}
                </span>
              </div>
              <p className="mt-0.5 text-sm text-ink-muted">{c.note}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
