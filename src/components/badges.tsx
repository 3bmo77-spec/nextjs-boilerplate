import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { deadlineText, daysUntil } from "@/lib/utils";
import {
  matchLabelText,
  matchLabelStyles,
  verificationLabels,
  verificationStyles,
  applicationStatusLabels,
  applicationStatusStyles,
} from "@/lib/labels";
import type {
  MatchLabel,
  VerificationStatus,
  ApplicationStatus,
} from "@/lib/types";
import { BadgeCheck, ShieldCheck, Clock, AlarmClock, Hourglass } from "lucide-react";

/** شارة نسبة المطابقة */
export function MatchBadge({
  percentage,
  label,
  size = "md",
}: {
  percentage: number;
  label: MatchLabel;
  size?: "sm" | "md";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-extrabold",
        matchLabelStyles[label],
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm"
      )}
    >
      <span className="tabular-nums">{percentage}%</span>
      <span className="opacity-50">·</span>
      <span>{matchLabelText[label]}</span>
    </span>
  );
}

/** شارة التحقق من المصدر */
export function VerificationBadge({
  status,
  showIcon = true,
}: {
  status: VerificationStatus;
  showIcon?: boolean;
}) {
  const style = verificationStyles[status];
  const Icon = style.tone === "trusted" ? ShieldCheck : BadgeCheck;
  return (
    <Badge
      className={style.className}
      icon={showIcon ? <Icon className="h-3.5 w-3.5" /> : undefined}
    >
      {verificationLabels[status]}
    </Badge>
  );
}

/** شارة الموعد النهائي — تدعم «قريبًا» للفرص غير المفتوحة و«حسب الإعلان» للتقديم المستمر */
export function DeadlineBadge({
  deadline,
  comingSoon = false,
  rolling = false,
  applyWindow,
}: {
  deadline: string;
  comingSoon?: boolean;
  rolling?: boolean;
  applyWindow?: string;
}) {
  // قريبًا — لم يُفتح بعد
  if (comingSoon) {
    return (
      <Badge className="bg-info/10 text-info ring-1 ring-info/20" icon={<Hourglass className="h-3.5 w-3.5" />}>
        {applyWindow ? `قريبًا · ${applyWindow}` : "قريبًا"}
      </Badge>
    );
  }
  // تقديم مستمر / حسب إعلان الجهة (بلا موعد ثابت)
  if (rolling || !deadline) {
    return (
      <Badge className="bg-sand-100 text-ink-soft" icon={<Clock className="h-3.5 w-3.5" />}>
        {applyWindow || "حسب إعلان الجهة"}
      </Badge>
    );
  }
  const d = daysUntil(deadline);
  const urgent = d >= 0 && d <= 5;
  const ended = d < 0;
  return (
    <Badge
      className={cn(
        ended
          ? "bg-sand-200 text-ink-muted"
          : urgent
          ? "bg-danger/10 text-danger"
          : "bg-sand-100 text-ink-soft"
      )}
      icon={
        urgent ? (
          <AlarmClock className="h-3.5 w-3.5" />
        ) : (
          <Clock className="h-3.5 w-3.5" />
        )
      }
    >
      {deadlineText(deadline)}
    </Badge>
  );
}

/** شارة حالة التقديم */
export function ApplicationStatusBadge({
  status,
}: {
  status: ApplicationStatus;
}) {
  return (
    <Badge className={applicationStatusStyles[status]}>
      {applicationStatusLabels[status]}
    </Badge>
  );
}
