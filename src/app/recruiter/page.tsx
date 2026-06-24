import {
  PlusCircle,
  Clock,
  CheckCircle2,
  AlertTriangle,
  FileText,
  Calendar,
  ExternalLink,
  Info,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/states";
import { submissionsByOrg, type Submission } from "@/data/submissions";
import { sampleRecruiter } from "@/data/profile";
import { getOrganization } from "@/data/organizations";
import {
  opportunityTypeLabels,
  moderationLabels,
  verificationLabels,
} from "@/lib/labels";
import { formatDate } from "@/lib/utils";
import type { ModerationStatus } from "@/lib/types";

const moderationStyles: Record<ModerationStatus, string> = {
  draft: "bg-sand-200 text-ink-muted",
  pending: "bg-info/10 text-info",
  approved: "bg-success/15 text-success",
  rejected: "bg-danger/10 text-danger",
  needs_changes: "bg-gold-100 text-gold-700",
};

export default function RecruiterDashboard() {
  const orgId = sampleRecruiter.organizationId;
  const org = getOrganization(orgId);
  const subs = submissionsByOrg(orgId);

  const stats = {
    total: subs.length,
    pending: subs.filter((s) => s.moderation === "pending").length,
    approved: subs.filter((s) => s.moderation === "approved").length,
    needsChanges: subs.filter((s) => s.moderation === "needs_changes").length,
  };

  return (
    <div className="space-y-6">
      {/* ترحيب */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">
            مرحبًا، {sampleRecruiter.fullName.split(" ")[0]}
          </h1>
          <p className="mt-1.5 text-sm text-ink-soft">
            إدارة فرص {org?.name ?? "جهتك"} — أنشئ، تابع حالة المراجعة، وحدّث
            فرصك.
          </p>
        </div>
        <ButtonLink href="/recruiter/new-opportunity" variant="primary">
          <PlusCircle className="h-4 w-4" />
          نشر فرصة جديدة
        </ButtonLink>
      </div>

      {/* مؤشرات */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          icon={<FileText className="h-5 w-5" />}
          label="إجمالي الفرص"
          value={stats.total}
          tone="brand"
        />
        <StatCard
          icon={<Clock className="h-5 w-5" />}
          label="قيد المراجعة"
          value={stats.pending}
          tone="info"
        />
        <StatCard
          icon={<AlertTriangle className="h-5 w-5" />}
          label="تحتاج تعديل"
          value={stats.needsChanges}
          tone="gold"
        />
        <StatCard
          icon={<CheckCircle2 className="h-5 w-5" />}
          label="معتمدة"
          value={stats.approved}
          tone="success"
        />
      </div>

      {/* تنبيه الجودة */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-brand-50 p-4">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
        <p className="text-xs leading-relaxed text-brand-800/90">
          تُراجَع كل فرصة قبل نشرها للتأكد من مصداقيتها. أضف رابط المصدر الرسمي
          ووصفًا دقيقًا لتسريع الاعتماد. الفرص بلا مصدر موثوق قد تُرفض.
        </p>
      </div>

      {/* قائمة الفرص */}
      <section>
        <h2 className="mb-4 text-xl font-extrabold text-ink">فرص جهتك</h2>
        {subs.length === 0 ? (
          <EmptyState
            icon={<FileText className="h-8 w-8" />}
            title="لم تنشر أي فرصة بعد"
            description="ابدأ بنشر أول فرصة لجهتك لتصل إلى آلاف الطلاب وحديثي التخرج."
            action={
              <ButtonLink href="/recruiter/new-opportunity" variant="primary">
                <PlusCircle className="h-4 w-4" />
                نشر فرصة
              </ButtonLink>
            }
          />
        ) : (
          <div className="space-y-3">
            {subs.map((s) => (
              <SubmissionRow key={s.id} sub={s} />
            ))}
          </div>
        )}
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
  tone: "brand" | "info" | "gold" | "success";
}) {
  const tones = {
    brand: "bg-brand-50 text-brand-600",
    info: "bg-info/10 text-info",
    gold: "bg-gold-100 text-gold-700",
    success: "bg-success/15 text-success",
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

function SubmissionRow({ sub }: { sub: Submission }) {
  return (
    <Card className="p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-extrabold text-ink">{sub.title}</h3>
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${
                moderationStyles[sub.moderation]
              }`}
            >
              {moderationLabels[sub.moderation]}
            </span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
            {sub.summary}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Tag>{opportunityTypeLabels[sub.type]}</Tag>
        <span className="text-xs text-ink-muted">{sub.city}</span>
        <span className="inline-flex items-center gap-1 text-xs text-ink-muted">
          <Calendar className="h-3.5 w-3.5" />
          آخر موعد: {formatDate(sub.deadline)}
        </span>
        <span className="text-xs text-ink-muted">
          أُرسلت: {formatDate(sub.submittedAt)}
        </span>
        <span className="text-xs text-ink-muted">
          التحقّق: {verificationLabels[sub.verification]}
        </span>
      </div>

      {/* ملاحظات الفحص الآلي */}
      {sub.autoFlags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {sub.autoFlags.map((f) => (
            <span
              key={f}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gold-50 px-2.5 py-1 text-xs font-bold text-gold-700"
            >
              <AlertTriangle className="h-3.5 w-3.5" />
              {f}
            </span>
          ))}
        </div>
      )}

      {/* ملاحظة المشرف */}
      {sub.reviewerNote && (
        <div className="mt-3 rounded-xl bg-sand-50 p-3 text-xs leading-relaxed text-ink-soft">
          <span className="font-extrabold text-ink">ملاحظة المراجعة: </span>
          {sub.reviewerNote}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border pt-4">
        {sub.moderation === "needs_changes" && (
          <ButtonLink
            href="/recruiter/new-opportunity"
            variant="primary"
            size="sm"
          >
            تعديل وإعادة الإرسال
          </ButtonLink>
        )}
        {sub.moderation === "draft" && (
          <ButtonLink
            href="/recruiter/new-opportunity"
            variant="primary"
            size="sm"
          >
            إكمال المسودة
          </ButtonLink>
        )}
        {sub.sourceUrl && (
          <a
            href={sub.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-800"
          >
            <ExternalLink className="h-4 w-4" />
            رابط المصدر
          </a>
        )}
      </div>
    </Card>
  );
}
