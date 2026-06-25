"use client";

import Link from "next/link";
import {
  Target,
  Wrench,
  AlarmClock,
  GraduationCap,
  Sparkles,
  ArrowLeft,
  Briefcase,
  Bookmark,
  ListChecks,
} from "lucide-react";
import { DashboardCard } from "@/components/DashboardCard";
import { ProfileCompletionCard } from "@/components/ProfileCompletionCard";
import { OpportunityCard } from "@/components/OpportunityCard";
import { SectionTitle } from "@/components/ui/Card";
import { NotificationCard } from "@/components/NotificationCard";
import { ButtonLink } from "@/components/ui/Button";
import { rankOpportunities } from "@/lib/matching";
import { usePublishedOpportunities } from "@/lib/use-published";
import { useProfile } from "@/lib/profile-store";
import { notifications, savedOpportunities, applications } from "@/data/activity";
import { daysUntil } from "@/lib/utils";

export default function DashboardPage() {
  const { profile } = useProfile();
  const { opportunities } = usePublishedOpportunities();
  const ranked = rankOpportunities(profile, opportunities);

  const excellent = ranked.filter((r) => r.match.matchLabel === "excellent");
  const minorGaps = ranked.filter((r) => r.match.matchLabel === "minor_gaps");
  const closingSoon = ranked.filter(
    (r) => daysUntil(r.opportunity.deadline) >= 0 && daysUntil(r.opportunity.deadline) <= 7
  );
  const gradPrograms = ranked.filter(
    (r) => r.opportunity.type === "graduate_program"
  );

  const firstName = profile.fullName.split(" ")[0];
  const recommended = ranked.slice(0, 4);

  return (
    <div className="space-y-8">
      {/* بطاقة الترحيب */}
      <div className="relative overflow-hidden rounded-3xl brand-gradient p-6 text-white shadow-lift sm:p-8">
        <div className="dotted-grid absolute inset-0 opacity-10" />
        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-white/70">
              أهلًا بعودتك 👋
            </p>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              {firstName ? `${firstName}، ` : ""}
              {excellent.length > 0
                ? `لديك ${excellent.length} فرص مناسبة جدًا اليوم`
                : "أكمل ملفك لنطابقك مع أنسب الفرص"}
            </h1>
            {(profile.headline || profile.university) && (
              <p className="mt-2 max-w-md text-sm text-white/80">
                {[profile.headline, profile.university]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            )}
          </div>
          <ButtonLink
            href="/opportunities"
            variant="gold"
            size="lg"
            className="shrink-0"
          >
            استكشف الفرص
            <ArrowLeft className="h-5 w-5" />
          </ButtonLink>
        </div>
      </div>

      {/* بطاقات التصنيف السريع */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <DashboardCard
          title="فرص مناسبة جدًا"
          value={excellent.length}
          icon={<Target className="h-5 w-5" />}
          tone="brand"
          href="/opportunities"
          hint="مطابقة 85% فأعلى"
        />
        <DashboardCard
          title="تحتاج تعديل بسيط"
          value={minorGaps.length}
          icon={<Wrench className="h-5 w-5" />}
          tone="gold"
          href="/opportunities"
          hint="حسّن ملفك لرفعها"
        />
        <DashboardCard
          title="تنتهي قريبًا"
          value={closingSoon.length}
          icon={<AlarmClock className="h-5 w-5" />}
          tone="danger"
          href="/opportunities"
          hint="خلال 7 أيام"
        />
        <DashboardCard
          title="برامج خريجين مفتوحة"
          value={gradPrograms.length}
          icon={<GraduationCap className="h-5 w-5" />}
          tone="neutral"
          href="/opportunities"
          hint="مفتوحة الآن"
        />
      </div>

      {/* الشبكة الرئيسية */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* العمود الرئيسي */}
        <div className="space-y-6 lg:col-span-2">
          <section>
            <SectionTitle
              title="موصى بها لك"
              subtitle="مرتّبة حسب نسبة مطابقتك"
              action={
                <Link
                  href="/opportunities"
                  className="inline-flex items-center gap-1 text-sm font-extrabold text-brand-700 hover:text-brand-800"
                >
                  عرض الكل
                  <ArrowLeft className="h-4 w-4" />
                </Link>
              }
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {recommended.map(({ opportunity, match }) => (
                <OpportunityCard
                  key={opportunity.id}
                  opportunity={opportunity}
                  match={match}
                />
              ))}
            </div>
          </section>

          {/* ملخص النشاط */}
          <section className="grid grid-cols-3 gap-3">
            <MiniStat
              icon={<Bookmark className="h-5 w-5" />}
              value={savedOpportunities.length}
              label="محفوظة"
              href="/saved"
            />
            <MiniStat
              icon={<ListChecks className="h-5 w-5" />}
              value={applications.length}
              label="تقديماتي"
              href="/applications"
            />
            <MiniStat
              icon={<Briefcase className="h-5 w-5" />}
              value={opportunities.length}
              label="إجمالي الفرص"
              href="/opportunities"
            />
          </section>
        </div>

        {/* العمود الجانبي */}
        <div className="space-y-6">
          <ProfileCompletionCard profile={profile} />

          {/* مساعد سعي */}
          <div className="rounded-2xl border border-brand-200 bg-brand-50/50 p-5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 text-white">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-extrabold text-ink">مساعد سعي</h3>
                <p className="text-xs text-ink-muted">اسأل عن فرصك بذكاء</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              «وش ينقصني قبل التقديم؟» — دع المساعد يحلّل ملفك ويقترح خطواتك
              التالية.
            </p>
            <ButtonLink
              href="/assistant"
              variant="primary"
              size="sm"
              fullWidth
              className="mt-4"
            >
              افتح المساعد
            </ButtonLink>
          </div>

          {/* آخر الإشعارات */}
          <div>
            <SectionTitle title="آخر التنبيهات" />
            <div className="space-y-2.5">
              {notifications.slice(0, 3).map((n) => (
                <NotificationCard key={n.id} n={n} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MiniStat({
  icon,
  value,
  label,
  href,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="flex flex-col items-center gap-1 rounded-2xl border border-border bg-surface p-4 text-center shadow-soft transition-colors hover:border-brand-200"
    >
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-sand-100 text-brand-600">
        {icon}
      </span>
      <span className="mt-1 text-xl font-extrabold text-ink tabular-nums">
        {value}
      </span>
      <span className="text-xs font-bold text-ink-muted">{label}</span>
    </Link>
  );
}
