import Link from "next/link";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/utils";
import type { Notification } from "@/lib/types";
import {
  Sparkles,
  AlarmClock,
  FileText,
  GraduationCap,
  Shield,
  RefreshCw,
  MessageSquare,
} from "lucide-react";

const iconMap = {
  new_match: Sparkles,
  deadline: AlarmClock,
  cv_update: FileText,
  graduate_program: GraduationCap,
  military: Shield,
  status_change: RefreshCw,
  recruiter_message: MessageSquare,
};

const toneMap = {
  new_match: "bg-brand-50 text-brand-600",
  deadline: "bg-danger/10 text-danger",
  cv_update: "bg-gold-100 text-gold-700",
  graduate_program: "bg-brand-50 text-brand-600",
  military: "bg-sand-200 text-ink-soft",
  status_change: "bg-info/10 text-info",
  recruiter_message: "bg-gold-100 text-gold-700",
};

export function NotificationCard({ n }: { n: Notification }) {
  const Icon = iconMap[n.type];
  const body = (
    <div
      className={cn(
        "flex items-start gap-3.5 rounded-2xl border p-4 transition-colors",
        n.read
          ? "border-border bg-surface"
          : "border-brand-200 bg-brand-50/40"
      )}
    >
      <span
        className={cn(
          "grid h-10 w-10 shrink-0 place-items-center rounded-xl",
          toneMap[n.type]
        )}
      >
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-extrabold text-ink">{n.title}</h4>
          {!n.read && (
            <span className="h-2 w-2 shrink-0 rounded-full bg-brand-600" />
          )}
        </div>
        <p className="mt-0.5 text-sm leading-relaxed text-ink-soft">{n.body}</p>
        <span className="mt-1 block text-xs text-ink-muted">
          {formatDate(n.createdAt)}
        </span>
      </div>
    </div>
  );

  if (n.opportunityId)
    return <Link href={`/opportunities/${n.opportunityId}`}>{body}</Link>;
  return body;
}
