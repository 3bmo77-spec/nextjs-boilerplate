"use client";

import { Bookmark, Compass } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { OpportunityCard } from "@/components/OpportunityCard";
import { EmptyState } from "@/components/states";
import { ButtonLink } from "@/components/ui/Button";
import { savedOpportunities } from "@/data/activity";
import { getOpportunity } from "@/data/opportunities";
import { computeMatch } from "@/lib/matching";
import { useProfile } from "@/lib/profile-store";

export default function SavedPage() {
  const { profile } = useProfile();
  const items = savedOpportunities
    .map((s) => getOpportunity(s.opportunityId))
    .filter((o): o is NonNullable<typeof o> => Boolean(o));

  return (
    <div>
      <PageHeader
        title="الفرص المحفوظة"
        subtitle={`${items.length} فرصة احتفظت بها للرجوع إليها لاحقًا`}
      />

      {items.length === 0 ? (
        <EmptyState
          icon={<Bookmark className="h-8 w-8" />}
          title="لا توجد فرص محفوظة بعد"
          description="احفظ الفرص التي تهمّك أثناء التصفّح لتجدها هنا بسهولة."
          action={
            <ButtonLink href="/opportunities" variant="primary">
              <Compass className="h-4 w-4" />
              استكشف الفرص
            </ButtonLink>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {items.map((o) => (
            <OpportunityCard
              key={o.id}
              opportunity={o}
              match={computeMatch(profile, o)}
              saved
            />
          ))}
        </div>
      )}
    </div>
  );
}
