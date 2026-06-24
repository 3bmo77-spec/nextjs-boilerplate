"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  FileSearch,
  ShieldCheck,
  GraduationCap,
  Building2,
  Sparkles,
  Target,
  ListChecks,
  Send,
  Star,
  Landmark,
  Shield,
  Cpu,
  type LucideIcon,
} from "lucide-react";
import { PublicHeader } from "@/components/layout/PublicHeader";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { MatchBadge, VerificationBadge } from "@/components/badges";
import { OrgLogo } from "@/components/OrgLogo";
import { Tag } from "@/components/ui/Badge";
import { rankOpportunities } from "@/lib/matching";
import { publishedOpportunities } from "@/data/opportunities";
import { sampleCandidate } from "@/data/profile";
import { getOrganization } from "@/data/organizations";
import { formatNumber } from "@/lib/utils";
import { useLocale } from "@/lib/i18n/locale";
import { useLabels } from "@/lib/i18n/labels";
import type { OpportunityType, MatchResult } from "@/lib/types";

type Ranked = { opportunity: (typeof publishedOpportunities)[number]; match: MatchResult }[];

export default function LandingPage() {
  const topMatches = rankOpportunities(
    sampleCandidate,
    publishedOpportunities
  ).slice(0, 3);

  return (
    <div className="min-h-screen">
      <PublicHeader />
      <Hero topMatches={topMatches} />
      <Stats />
      <Features />
      <Categories />
      <HowItWorks />
      <RecruiterCTA />
      <Footer />
    </div>
  );
}

/* السهم الأمامي يتبع اتجاه اللغة */
function useFwdIcon(): LucideIcon {
  const { lang } = useLocale();
  return lang === "ar" ? ArrowLeft : ArrowRight;
}

/* ----------------------------- Hero ----------------------------- */
function Hero({ topMatches }: { topMatches: Ranked }) {
  const { t } = useLocale();
  const L = useLabels();
  const Fwd = useFwdIcon();
  return (
    <section className="hero-gradient relative overflow-hidden">
      <div className="dotted-grid absolute inset-0 opacity-60" />
      <div className="container-app relative grid gap-12 py-16 lg:grid-cols-2 lg:items-center lg:py-24">
        {/* النص */}
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-bold text-brand-700">
            <Sparkles className="h-3.5 w-3.5" />
            {t("landing.heroBadge")}
          </span>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.15] text-ink sm:text-5xl lg:text-6xl">
            {t("landing.heroTitle1")}
            <br />
            {t("landing.heroTitleTo")}{" "}
            <span className="text-gradient-gold">
              {t("landing.heroTitleHighlight")}
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft sm:text-lg">
            {t("landing.heroDesc")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink href="/signup" variant="primary" size="lg">
              {t("landing.startNow")}
              <Fwd className="h-5 w-5" />
            </ButtonLink>
            <ButtonLink href="/opportunities" variant="outline" size="lg">
              {t("landing.exploreOpps")}
            </ButtonLink>
          </div>

          <div className="mt-8 flex items-center gap-6 text-sm text-ink-muted">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-brand-600" />
              {t("landing.trustVerified")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 text-gold-500" />
              {t("landing.trustFree")}
            </span>
          </div>
        </div>

        {/* معاينة بطاقات المطابقة */}
        <div className="relative">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand-600/10 to-gold-400/10 blur-2xl" />
          <Reveal className="rounded-3xl border border-border bg-surface/80 p-4 shadow-lift backdrop-blur sm:p-5">
            <div className="mb-3 flex items-center justify-between px-1">
              <span className="text-sm font-extrabold text-ink">
                {t("landing.matchedForYou")}
              </span>
              <span className="text-xs font-bold text-brand-700">
                {sampleCandidate.major}
              </span>
            </div>
            <div className="space-y-3">
              {topMatches.map(({ opportunity, match }, i) => {
                const org = getOrganization(opportunity.organizationId);
                return (
                  <Reveal
                    key={opportunity.id}
                    delay={0.1 * (i + 1)}
                    className="rounded-2xl border border-border bg-surface p-4 shadow-soft"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        {org && (
                          <OrgLogo
                            text={org.logoText}
                            color={org.brandColor}
                            size="sm"
                          />
                        )}
                        <div>
                          <p className="text-sm font-extrabold text-ink">
                            {opportunity.title}
                          </p>
                          <p className="mt-0.5 text-xs text-ink-muted">
                            {org?.name} · {opportunity.city}
                          </p>
                        </div>
                      </div>
                      <MatchBadge
                        percentage={match.matchPercentage}
                        label={match.matchLabel}
                        size="sm"
                      />
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <Tag>{L.oppType(opportunity.type)}</Tag>
                      <VerificationBadge status={opportunity.verification} />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- Stats ----------------------------- */
function Stats() {
  const { t } = useLocale();
  const stats = [
    { value: 1280, label: t("landing.statOpps") },
    { value: 16, label: t("landing.statOrgs") },
    { value: 14, label: t("landing.statSectors") },
    { value: 92, label: t("landing.statAccuracy"), raw: true },
  ];
  return (
    <section className="container-app -mt-8 pb-4">
      <div className="grid grid-cols-2 gap-3 rounded-3xl border border-border bg-surface p-5 shadow-card sm:gap-5 lg:grid-cols-4 lg:p-7">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="text-3xl font-extrabold text-brand-700 sm:text-4xl">
              {s.raw ? s.value : formatNumber(s.value)}
              {!s.raw && "+"}
            </div>
            <div className="mt-1 text-sm font-bold text-ink-muted">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------- Features ----------------------------- */
function Features() {
  const { t } = useLocale();
  const features = [
    { icon: FileSearch, title: t("landing.feat1Title"), desc: t("landing.feat1Desc") },
    { icon: ShieldCheck, title: t("landing.feat2Title"), desc: t("landing.feat2Desc") },
    { icon: GraduationCap, title: t("landing.feat3Title"), desc: t("landing.feat3Desc") },
    { icon: Building2, title: t("landing.feat4Title"), desc: t("landing.feat4Desc") },
  ];
  return (
    <section className="container-app py-16 lg:py-20">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">
          {t("landing.featuresTitle")}
        </h2>
        <p className="mt-3 text-base text-ink-soft">{t("landing.featuresDesc")}</p>
      </Reveal>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f, i) => (
          <Reveal
            key={f.title}
            delay={i * 0.08}
            className="group rounded-2xl border border-border bg-surface p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card"
          >
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
              <f.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-ink">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------- Categories ----------------------------- */
function Categories() {
  const { t } = useLocale();
  const L = useLabels();
  const Fwd = useFwdIcon();
  const cats: { icon: LucideIcon; type: OpportunityType }[] = [
    { icon: GraduationCap, type: "training" },
    { icon: ListChecks, type: "tamheer" },
    { icon: Star, type: "graduate_program" },
    { icon: Cpu, type: "fresh_grad" },
    { icon: Landmark, type: "government" },
    { icon: Shield, type: "military_college" },
    { icon: Building2, type: "private" },
  ];
  return (
    <section className="border-y border-border bg-sand-50 py-16 lg:py-20">
      <div className="container-app">
        <Reveal className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-extrabold text-ink sm:text-4xl">
              {t("landing.catsTitle")}
            </h2>
            <p className="mt-3 text-base text-ink-soft">{t("landing.catsDesc")}</p>
          </div>
          <Link
            href="/opportunities"
            className="hidden shrink-0 items-center gap-1.5 text-sm font-extrabold text-brand-700 hover:text-brand-800 sm:inline-flex"
          >
            {t("common.viewAll")}
            <Fwd className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {cats.map((c, i) => (
            <Reveal key={c.type} delay={i * 0.05}>
              <Link
                href="/opportunities"
                className="group flex flex-col items-center gap-3 rounded-2xl border border-border bg-surface p-6 text-center shadow-soft transition-all hover:-translate-y-1 hover:border-brand-200 hover:shadow-card"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <c.icon className="h-7 w-7" />
                </span>
                <span className="text-sm font-extrabold text-ink">
                  {L.oppType(c.type)}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- How it works ----------------------------- */
function HowItWorks() {
  const { t } = useLocale();
  const steps = [
    { icon: FileSearch, title: t("landing.step1Title"), desc: t("landing.step1Desc") },
    { icon: Target, title: t("landing.step2Title"), desc: t("landing.step2Desc") },
    { icon: Send, title: t("landing.step3Title"), desc: t("landing.step3Desc") },
  ];
  return (
    <section id="how" className="container-app py-16 lg:py-24">
      <Reveal className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-extrabold text-gold-700">
          {t("landing.howKicker")}
        </span>
        <h2 className="mt-2 text-3xl font-extrabold text-ink sm:text-4xl">
          {t("landing.howTitle")}
        </h2>
      </Reveal>

      <div className="relative mt-14 grid gap-8 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.12} className="relative text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand-700 text-white shadow-lift">
              <s.icon className="h-8 w-8" />
            </div>
            <div className="mx-auto mt-4 grid h-7 w-7 place-items-center rounded-full bg-gold-100 text-xs font-extrabold text-gold-700">
              {i + 1}
            </div>
            <h3 className="mt-3 text-lg font-extrabold text-ink">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.desc}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ----------------------------- Recruiter CTA ----------------------------- */
function RecruiterCTA() {
  const { t } = useLocale();
  const Fwd = useFwdIcon();
  return (
    <section className="container-app pb-20">
      <Reveal className="relative overflow-hidden rounded-3xl brand-gradient px-6 py-14 text-center shadow-lift sm:px-12">
        <div className="dotted-grid absolute inset-0 opacity-10" />
        <div className="relative mx-auto max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold text-white">
            <Building2 className="h-3.5 w-3.5" />
            {t("landing.ctaBadge")}
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
            {t("landing.ctaTitle")}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-white/80">
            {t("landing.ctaDesc")}
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/recruiter" variant="gold" size="lg">
              {t("landing.ctaPanel")}
              <Fwd className="h-5 w-5" />
            </ButtonLink>
            <ButtonLink
              href="/recruiter/new-opportunity"
              size="lg"
              className="bg-white/10 text-white hover:bg-white/20"
            >
              {t("landing.ctaAddOpp")}
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
