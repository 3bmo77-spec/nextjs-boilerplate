"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X, Search as SearchIcon } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SearchBar } from "@/components/SearchBar";
import {
  FilterSidebar,
  emptyFilters,
  type FilterState,
} from "@/components/FilterSidebar";
import { OpportunityCard } from "@/components/OpportunityCard";
import { EmptyState } from "@/components/states";
import { Button } from "@/components/ui/Button";
import { rankOpportunities } from "@/lib/matching";
import { usePublishedOpportunities } from "@/lib/use-published";
import { useProfile } from "@/lib/profile-store";
import { getOrganization } from "@/data/organizations";
import { savedOpportunities } from "@/data/activity";

export default function OpportunitiesPage() {
  const { profile } = useProfile();
  const { opportunities } = usePublishedOpportunities();
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [sheetOpen, setSheetOpen] = useState(false);

  const savedIds = new Set(savedOpportunities.map((s) => s.opportunityId));

  const ranked = useMemo(
    () => rankOpportunities(profile, opportunities),
    [profile, opportunities]
  );

  const results = useMemo(() => {
    return ranked.filter(({ opportunity: o, match }) => {
      const org = getOrganization(o.organizationId);
      // البحث النصي
      if (query) {
        const q = query.trim();
        const hay = `${o.title} ${o.summary} ${org?.name} ${o.majors.join(
          " "
        )} ${o.tags.join(" ")} ${o.city}`;
        if (!hay.includes(q)) return false;
      }
      if (filters.city && o.city !== filters.city) return false;
      if (filters.major && !o.majors.some((m) => m.includes(filters.major)))
        return false;
      if (filters.type && o.type !== filters.type) return false;
      if (filters.sector && o.sector !== filters.sector) return false;
      if (filters.degree && !o.degreeLevels.includes(filters.degree))
        return false;
      if (filters.workMode && o.workMode !== filters.workMode) return false;
      if (filters.noExperience && !o.noExperienceRequired) return false;
      if (filters.freshGrad && !o.freshGradFriendly) return false;
      if (filters.endsWithEmployment && !o.endsWithEmployment) return false;
      if (
        filters.verifiedOnly &&
        !["verified_source", "official_feed"].includes(o.verification)
      )
        return false;
      if (filters.highlyMatchedOnly && match.matchLabel !== "excellent")
        return false;
      return true;
    });
  }, [ranked, query, filters]);

  const activeFilterCount = Object.values(filters).filter(
    (v) => v !== "" && v !== false
  ).length;

  return (
    <div>
      <PageHeader
        title="استكشف الفرص"
        subtitle={`${results.length} فرصة مطابقة لملفك`}
      />

      {/* شريط البحث + زر الفلاتر للجوال */}
      <div className="mb-6 flex gap-3">
        <div className="flex-1">
          <SearchBar value={query} onChange={setQuery} />
        </div>
        <Button
          variant="outline"
          className="shrink-0 lg:hidden"
          onClick={() => setSheetOpen(true)}
        >
          <SlidersHorizontal className="h-4 w-4" />
          فلترة
          {activeFilterCount > 0 && (
            <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-600 text-[10px] text-white">
              {activeFilterCount}
            </span>
          )}
        </Button>
      </div>

      <div className="flex gap-6">
        {/* الفلاتر — سطح المكتب */}
        <aside className="hidden w-72 shrink-0 lg:block">
          <div className="sticky top-20 rounded-2xl border border-border bg-surface p-5 shadow-soft">
            <FilterSidebar
              filters={filters}
              onChange={setFilters}
              onReset={() => setFilters(emptyFilters)}
            />
          </div>
        </aside>

        {/* النتائج */}
        <div className="min-w-0 flex-1">
          {results.length === 0 ? (
            <EmptyState
              icon={<SearchIcon className="h-8 w-8" />}
              title="لا توجد فرص مطابقة"
              description="جرّب تعديل كلمات البحث أو إزالة بعض الفلاتر لرؤية نتائج أكثر."
              action={
                <Button
                  variant="outline"
                  onClick={() => {
                    setFilters(emptyFilters);
                    setQuery("");
                  }}
                >
                  إعادة تعيين الكل
                </Button>
              }
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {results.map(({ opportunity, match }) => (
                <OpportunityCard
                  key={opportunity.id}
                  opportunity={opportunity}
                  match={match}
                  saved={savedIds.has(opportunity.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* لوحة الفلاتر — الجوال */}
      {sheetOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={() => setSheetOpen(false)}
          />
          <div className="absolute inset-x-0 bottom-0 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-surface p-5 shadow-lift">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-base font-extrabold text-ink">
                تصفية النتائج
              </span>
              <button
                onClick={() => setSheetOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-xl bg-sand-100"
                aria-label="إغلاق"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <FilterSidebar
              filters={filters}
              onChange={setFilters}
              onReset={() => setFilters(emptyFilters)}
            />
            <Button
              fullWidth
              size="lg"
              className="mt-6"
              onClick={() => setSheetOpen(false)}
            >
              عرض {results.length} فرصة
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
