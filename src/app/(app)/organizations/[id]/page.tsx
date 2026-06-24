import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Globe,
  Calendar,
  ArrowLeft,
  Briefcase,
} from "lucide-react";
import { OrgLogo } from "@/components/OrgLogo";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Badge";
import { VerificationBadge } from "@/components/badges";
import { LiveSimilarGrid } from "@/components/opportunity/LiveMatch";
import { FollowButton } from "@/components/FollowButton";
import { EmptyState } from "@/components/states";
import { organizations, getOrganization } from "@/data/organizations";
import { publishedOpportunities } from "@/data/opportunities";
import { sectorLabels, opportunityTypeLabels } from "@/lib/labels";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return organizations.map((o) => ({ id: o.id }));
}

export default function OrganizationDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const org = getOrganization(params.id);
  if (!org) notFound();

  const orgOpps = publishedOpportunities.filter(
    (o) => o.organizationId === org.id
  );

  return (
    <div className="space-y-6">
      <Link
        href="/organizations"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-muted hover:text-brand-700"
      >
        <ArrowLeft className="h-4 w-4 rotate-180" />
        العودة إلى الجهات
      </Link>

      {/* بطاقة الجهة */}
      <Card className="overflow-hidden">
        <div className="brand-gradient h-24" />
        <div className="px-6 pb-6 sm:px-8">
          <div className="-mt-10 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div className="rounded-3xl ring-4 ring-surface">
                <OrgLogo
                  text={org.logoText}
                  color={org.brandColor}
                  size="lg"
                />
              </div>
              <div className="pb-1">
                <h1 className="text-2xl font-extrabold text-ink sm:text-3xl">
                  {org.name}
                </h1>
                {org.nameEn && (
                  <p className="text-sm font-medium text-ink-muted">
                    {org.nameEn}
                  </p>
                )}
              </div>
            </div>
            <FollowButton />
          </div>

          <p className="mt-5 max-w-2xl leading-relaxed text-ink-soft">
            {org.about}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <Info icon={<Briefcase className="h-4 w-4" />} text={sectorLabels[org.sector]} />
            <Info icon={<MapPin className="h-4 w-4" />} text={org.city} />
            <Info
              icon={<Calendar className="h-4 w-4" />}
              text={`آخر تحديث: ${formatDate(org.lastUpdated)}`}
            />
            {org.website && (
              <a
                href={org.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-brand-700 hover:text-brand-800"
              >
                <Globe className="h-4 w-4" />
                الموقع الرسمي
              </a>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <VerificationBadge status={org.sourceStatus} />
            {org.typicalPrograms.map((p) => (
              <Tag key={p}>{opportunityTypeLabels[p]}</Tag>
            ))}
          </div>
        </div>
      </Card>

      {/* الفرص المتاحة */}
      <section>
        <h2 className="mb-4 text-xl font-extrabold text-ink">
          الفرص المتاحة ({orgOpps.length})
        </h2>
        {orgOpps.length === 0 ? (
          <EmptyState
            icon={<Briefcase className="h-8 w-8" />}
            title="لا توجد فرص مفتوحة حاليًا"
            description="تابع هذه الجهة لتصلك تنبيهات فور إضافة فرص جديدة."
          />
        ) : (
          <LiveSimilarGrid opps={orgOpps} />
        )}
      </section>
    </div>
  );
}

function Info({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-ink-soft">
      <span className="text-ink-muted">{icon}</span>
      {text}
    </span>
  );
}
