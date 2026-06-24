import {
  ShieldCheck,
  Clock,
  XCircle,
  AlertTriangle,
  Briefcase,
  Building2,
  Users,
  ArrowLeft,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { submissions } from "@/data/submissions";
import { opportunities } from "@/data/opportunities";
import { organizations, getOrganization } from "@/data/organizations";
import { opportunityTypeLabels, moderationLabels } from "@/lib/labels";
import { formatDate } from "@/lib/utils";
import type { ModerationStatus } from "@/lib/types";

const moderationStyles: Record<ModerationStatus, string> = {
  draft: "bg-sand-200 text-ink-muted",
  pending: "bg-info/10 text-info",
  approved: "bg-success/15 text-success",
  rejected: "bg-danger/10 text-danger",
  needs_changes: "bg-gold-100 text-gold-700",
};

export default function AdminDashboard() {
  const pending = submissions.filter((s) => s.moderation === "pending");
  const needsChanges = submissions.filter(
    (s) => s.moderation === "needs_changes"
  );
  const rejected = submissions.filter((s) => s.moderation === "rejected");
  const flagged = submissions.filter((s) => s.autoFlags.length > 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">
            نظرة عامة على المنصة
          </h1>
          <p className="mt-1.5 text-sm text-ink-soft">
            راقب جودة المحتوى وراجع الفرص المعلّقة قبل نشرها.
          </p>
        </div>
        <ButtonLink href="/admin/review" variant="primary">
          <ShieldCheck className="h-4 w-4" />
          فتح طابور المراجعة
        </ButtonLink>
      </div>

      {/* مؤشرات المراجعة */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          icon={<Clock className="h-5 w-5" />}
          label="قيد المراجعة"
          value={pending.length}
          tone="info"
        />
        <StatCard
          icon={<AlertTriangle className="h-5 w-5" />}
          label="تحتاج تعديل"
          value={needsChanges.length}
          tone="gold"
        />
        <StatCard
          icon={<XCircle className="h-5 w-5" />}
          label="مرفوضة"
          value={rejected.length}
          tone="danger"
        />
        <StatCard
          icon={<AlertTriangle className="h-5 w-5" />}
          label="عليها ملاحظات آلية"
          value={flagged.length}
          tone="gold"
        />
      </div>

      {/* مؤشرات عامة */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          icon={<Briefcase className="h-5 w-5" />}
          label="فرص منشورة"
          value={opportunities.filter((o) => o.moderation === "approved").length}
          tone="brand"
        />
        <StatCard
          icon={<Building2 className="h-5 w-5" />}
          label="جهات مسجّلة"
          value={organizations.length}
          tone="brand"
        />
        <StatCard
          icon={<Users className="h-5 w-5" />}
          label="جهات توظيف نشطة"
          value={new Set(submissions.map((s) => s.organizationId)).size}
          tone="brand"
        />
      </div>

      {/* طابور المراجعة السريع */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-ink">بانتظار قرارك</h2>
          <ButtonLink href="/admin/review" variant="ghost" size="sm">
            عرض الكل
            <ArrowLeft className="h-4 w-4" />
          </ButtonLink>
        </div>

        <div className="space-y-3">
          {[...pending, ...needsChanges].slice(0, 4).map((s) => {
            const org = getOrganization(s.organizationId);
            return (
              <Card key={s.id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-extrabold text-ink">{s.title}</h3>
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${
                        moderationStyles[s.moderation]
                      }`}
                    >
                      {moderationLabels[s.moderation]}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <Tag>{opportunityTypeLabels[s.type]}</Tag>
                    <span className="text-xs text-ink-muted">{org?.name}</span>
                    <span className="text-xs text-ink-muted">
                      أُرسلت: {formatDate(s.submittedAt)}
                    </span>
                  </div>
                </div>
                <ButtonLink href="/admin/review" variant="outline" size="sm">
                  مراجعة
                </ButtonLink>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  tone,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  tone: "brand" | "info" | "gold" | "success" | "danger";
}) {
  const tones = {
    brand: "bg-brand-50 text-brand-600",
    info: "bg-info/10 text-info",
    gold: "bg-gold-100 text-gold-700",
    success: "bg-success/15 text-success",
    danger: "bg-danger/10 text-danger",
  };
  return (
    <Card className="p-5">
      <span className={`grid h-10 w-10 place-items-center rounded-xl ${tones[tone]}`}>
        {icon}
      </span>
      <div className="mt-3 text-3xl font-extrabold text-ink tabular-nums">
        {value}
      </div>
      <div className="text-sm font-bold text-ink-muted">{label}</div>
    </Card>
  );
}
