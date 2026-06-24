import Link from "next/link";
import { MapPin, ArrowLeft } from "lucide-react";
import { OrgLogo } from "@/components/OrgLogo";
import { VerificationBadge } from "@/components/badges";
import { Tag } from "@/components/ui/Badge";
import { sectorLabels, opportunityTypeLabels } from "@/lib/labels";
import { publishedOpportunities } from "@/data/opportunities";
import type { Organization } from "@/lib/types";

export function OrganizationCard({ org }: { org: Organization }) {
  const count = publishedOpportunities.filter(
    (o) => o.organizationId === org.id
  ).length;

  return (
    <Link
      href={`/organizations/${org.id}`}
      className="group flex flex-col rounded-2xl border border-border bg-surface p-5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card"
    >
      <div className="flex items-start gap-4">
        <OrgLogo text={org.logoText} color={org.brandColor} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-extrabold text-ink group-hover:text-brand-700">
            {org.name}
          </h3>
          <p className="mt-0.5 text-sm text-ink-muted">
            {sectorLabels[org.sector]}
          </p>
          <div className="mt-1 flex items-center gap-1 text-xs text-ink-muted">
            <MapPin className="h-3.5 w-3.5" />
            {org.city}
          </div>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-soft">
        {org.about}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {org.typicalPrograms.slice(0, 3).map((p) => (
          <Tag key={p}>{opportunityTypeLabels[p]}</Tag>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
        <VerificationBadge status={org.sourceStatus} />
        <span className="inline-flex items-center gap-1 text-sm font-bold text-brand-700">
          {count} فرصة
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
