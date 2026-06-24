import Link from "next/link";
import { ListChecks, Compass, Calendar, ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/Card";
import { OrgLogo } from "@/components/OrgLogo";
import { ApplicationStatusBadge } from "@/components/badges";
import { EmptyState } from "@/components/states";
import { ButtonLink } from "@/components/ui/Button";
import { applications } from "@/data/activity";
import { getOpportunity } from "@/data/opportunities";
import { getOrganization } from "@/data/organizations";
import { applicationStatusLabels } from "@/lib/labels";
import { formatDate } from "@/lib/utils";
import type { Application, ApplicationStatus } from "@/lib/types";

/** أعمدة المتتبّع بالترتيب المنطقي لرحلة التقديم */
const columns: { status: ApplicationStatus; accent: string }[] = [
  { status: "applied", accent: "border-t-brand-400" },
  { status: "interview", accent: "border-t-gold-400" },
  { status: "waiting", accent: "border-t-info" },
  { status: "accepted", accent: "border-t-success" },
  { status: "rejected", accent: "border-t-danger" },
];

export default function ApplicationsPage() {
  const byStatus = (s: ApplicationStatus) =>
    applications.filter((a) => a.status === s);

  return (
    <div>
      <PageHeader
        title="تقديماتي"
        subtitle={`${applications.length} تقديم — تابع حالتها في مكان واحد`}
      />

      {applications.length === 0 ? (
        <EmptyState
          icon={<ListChecks className="h-8 w-8" />}
          title="لم تقدّم على أي فرصة بعد"
          description="عند التقديم عبر روابط الجهات الرسمية، سجّل تقديمك هنا لمتابعته."
          action={
            <ButtonLink href="/opportunities" variant="primary">
              <Compass className="h-4 w-4" />
              استكشف الفرص
            </ButtonLink>
          }
        />
      ) : (
        <>
          {/* لوحة الحالات — تمرير أفقي على الجوال */}
          <div className="-mx-4 overflow-x-auto px-4 pb-2">
            <div className="grid min-w-[900px] grid-cols-5 gap-4 lg:min-w-0">
              {columns.map((col) => {
                const items = byStatus(col.status);
                return (
                  <div key={col.status} className="flex flex-col">
                    <div
                      className={`mb-3 flex items-center justify-between rounded-xl border-t-4 bg-surface px-3 py-2.5 shadow-soft ${col.accent}`}
                    >
                      <span className="text-sm font-extrabold text-ink">
                        {applicationStatusLabels[col.status]}
                      </span>
                      <span className="grid h-6 min-w-6 place-items-center rounded-full bg-sand-100 px-1.5 text-xs font-bold text-ink-muted tabular-nums">
                        {items.length}
                      </span>
                    </div>
                    <div className="flex flex-col gap-3">
                      {items.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-border px-3 py-6 text-center text-xs text-ink-muted">
                          لا يوجد
                        </p>
                      ) : (
                        items.map((a) => <ApplicationCard key={a.id} app={a} />)
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-ink-muted">
            تنبيه: حالات التقديم تُحدّث يدويًا في هذا الإصدار. التقديم الرسمي يتم
            عبر روابط الجهات.
          </p>
        </>
      )}
    </div>
  );
}

function ApplicationCard({ app }: { app: Application }) {
  const opp = getOpportunity(app.opportunityId);
  if (!opp) return null;
  const org = getOrganization(opp.organizationId);

  return (
    <Card className="p-3.5">
      <div className="flex items-start gap-2.5">
        {org && <OrgLogo text={org.logoText} color={org.brandColor} size="sm" />}
        <div className="min-w-0">
          <Link
            href={`/opportunities/${opp.id}`}
            className="block text-sm font-extrabold leading-snug text-ink hover:text-brand-700"
          >
            {opp.title}
          </Link>
          <p className="mt-0.5 truncate text-xs text-ink-muted">{org?.name}</p>
        </div>
      </div>

      {app.note && (
        <p className="mt-2.5 rounded-lg bg-sand-50 p-2 text-xs leading-relaxed text-ink-soft">
          {app.note}
        </p>
      )}

      <div className="mt-2.5 flex items-center justify-between">
        <ApplicationStatusBadge status={app.status} />
        <span className="inline-flex items-center gap-1 text-[11px] text-ink-muted">
          <Calendar className="h-3 w-3" />
          {formatDate(app.updatedAt)}
        </span>
      </div>

      <Link
        href={`/opportunities/${opp.id}`}
        className="mt-2.5 inline-flex items-center gap-1 text-xs font-bold text-brand-700 hover:text-brand-800"
      >
        التفاصيل
        <ArrowLeft className="h-3 w-3" />
      </Link>
    </Card>
  );
}
