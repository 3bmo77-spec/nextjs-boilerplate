"use client";

/**
 * مكوّنات المطابقة الحيّة لصفحة تفاصيل الفرصة.
 *
 * صفحة التفاصيل تبقى Server Component (مع generateStaticParams لتوليد
 * الصفحات مسبقًا)، لكن أجزاء المطابقة تُحسب على العميل من **الملف الحيّ**
 * (useProfile) كي تنعكس تعديلات المستخدم فورًا دون إعادة نشر.
 */

import {
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { MatchBadge } from "@/components/badges";
import { MatchBreakdown } from "@/components/MatchBreakdown";
import { OpportunityCard } from "@/components/OpportunityCard";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { ProgressBar } from "@/components/states";
import { computeMatch } from "@/lib/matching";
import { useProfile } from "@/lib/profile-store";
import type { Opportunity } from "@/lib/types";

/** شارة المطابقة في ترويسة الفرصة — تعتمد على الملف الحيّ */
export function LiveMatchBadge({ opp }: { opp: Opportunity }) {
  const { profile } = useProfile();
  const match = computeMatch(profile, opp);
  return (
    <MatchBadge percentage={match.matchPercentage} label={match.matchLabel} />
  );
}

/** بطاقة تحليل المطابقة الجانبية — تعتمد على الملف الحيّ */
export function LiveMatchPanel({ opp }: { opp: Opportunity }) {
  const { profile } = useProfile();
  const match = computeMatch(profile, opp);

  return (
    <Card className="overflow-hidden">
      <div className="brand-gradient p-5 text-white">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5" />
          <span className="text-sm font-extrabold">تحليل المطابقة</span>
        </div>
        <div className="mt-3 flex items-end gap-2">
          <span className="text-4xl font-extrabold">
            {match.matchPercentage}%
          </span>
          <span className="mb-1.5 text-sm font-bold text-white/80">مطابقة</span>
        </div>
        <div className="mt-3">
          <ProgressBar
            value={match.matchPercentage}
            tone="gold"
            className="bg-white/20"
          />
        </div>
      </div>

      <div className="p-5">
        {/* سبب الترشيح */}
        <div className="rounded-xl bg-brand-50 p-3.5">
          <div className="flex items-center gap-1.5 text-brand-800">
            <CheckCircle2 className="h-4 w-4" />
            <span className="text-xs font-extrabold">سبب الترشيح</span>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-brand-800/90">
            {match.explanationArabic}
          </p>
        </div>

        {/* ما الذي ينقصك */}
        {match.recommendations.length > 0 && (
          <div className="mt-4">
            <h4 className="text-sm font-extrabold text-ink">لرفع فرصك</h4>
            <ul className="mt-2 space-y-2">
              {match.recommendations.map((r, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 text-sm text-ink-soft"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-500" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* تفصيل المعايير */}
        <div className="mt-5 border-t border-border pt-3">
          <h4 className="mb-1 text-sm font-extrabold text-ink">
            تفصيل المعايير
          </h4>
          <MatchBreakdown criteria={match.allCriteria} />
        </div>

        <ButtonLink
          href="/assistant"
          variant="outline"
          size="sm"
          fullWidth
          className="mt-4"
        >
          <Sparkles className="h-4 w-4" />
          اسأل مساعد سعي عن هذه الفرصة
        </ButtonLink>
      </div>
    </Card>
  );
}

/** شبكة الفرص المشابهة — مطابقتها محسوبة من الملف الحيّ */
export function LiveSimilarGrid({ opps }: { opps: Opportunity[] }) {
  const { profile } = useProfile();
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {opps.map((o) => (
        <OpportunityCard
          key={o.id}
          opportunity={o}
          match={computeMatch(profile, o)}
        />
      ))}
    </div>
  );
}
