import Link from "next/link";
import { MapPin, Building2, ArrowLeft } from "lucide-react";
import { Tag } from "@/components/ui/Badge";
import { OrgLogo } from "@/components/OrgLogo";
import { SaveButton } from "@/components/SaveButton";
import {
  MatchBadge,
  VerificationBadge,
  DeadlineBadge,
} from "@/components/badges";
import { getOrganization } from "@/data/organizations";
import { opportunityTypeLabels, workModeLabels } from "@/lib/labels";
import type { Opportunity, MatchResult } from "@/lib/types";
import { ButtonLink } from "@/components/ui/Button";

/**
 * بطاقة الفرصة — قابلة للمسح السريع (scannable).
 * تعرض الجهة، النوع، المدينة، الموعد، التحقق، ونسبة المطابقة (اختياري).
 */
export function OpportunityCard({
  opportunity,
  match,
  saved,
  compact = false,
}: {
  opportunity: Opportunity;
  match?: MatchResult;
  saved?: boolean;
  compact?: boolean;
}) {
  const org = getOrganization(opportunity.organizationId);

  return (
    <div className="group relative flex flex-col rounded-2xl border border-border bg-surface p-5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card">
      {/* الصف العلوي: الشعار + الجهة + المطابقة */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          {org && <OrgLogo text={org.logoText} color={org.brandColor} size="sm" />}
          <div className="min-w-0">
            <Link
              href={`/opportunities/${opportunity.id}`}
              className="block truncate text-base font-extrabold text-ink hover:text-brand-700"
            >
              {opportunity.title}
            </Link>
            <div className="mt-0.5 flex items-center gap-1.5 text-sm text-ink-muted">
              <Building2 className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{org?.name}</span>
            </div>
          </div>
        </div>
        {match && (
          <MatchBadge
            percentage={match.matchPercentage}
            label={match.matchLabel}
            size="sm"
          />
        )}
      </div>

      {/* الملخص */}
      {!compact && (
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ink-soft">
          {opportunity.summary}
        </p>
      )}

      {/* المعلومات الوصفية */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Tag>{opportunityTypeLabels[opportunity.type]}</Tag>
        <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted">
          <MapPin className="h-3.5 w-3.5" />
          {opportunity.city} · {workModeLabels[opportunity.workMode]}
        </span>
      </div>

      {/* الشارات */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <VerificationBadge status={opportunity.verification} />
        <DeadlineBadge
          deadline={opportunity.deadline}
          comingSoon={opportunity.comingSoon}
          rolling={opportunity.rolling}
          applyWindow={opportunity.applyWindow}
        />
      </div>

      {/* الأزرار */}
      <div className="mt-4 flex items-center gap-2 border-t border-border pt-4">
        <ButtonLink
          href={`/opportunities/${opportunity.id}`}
          variant="outline"
          size="sm"
          className="flex-1"
        >
          عرض التفاصيل
          <ArrowLeft className="h-4 w-4" />
        </ButtonLink>
        {opportunity.sourceUrl ? (
          <ButtonLink
            href={`/opportunities/${opportunity.id}#apply`}
            variant="primary"
            size="sm"
            className="flex-1"
          >
            {opportunity.comingSoon ? "تابع الإعلان" : "قدّم الآن"}
          </ButtonLink>
        ) : null}
        <SaveButton initialSaved={saved} size="sm" />
      </div>
    </div>
  );
}
