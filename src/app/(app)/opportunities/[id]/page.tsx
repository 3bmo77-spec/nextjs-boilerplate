import Link from "next/link";
import { notFound } from "next/navigation";
import {
  MapPin,
  Calendar,
  Briefcase,
  Layers,
  ExternalLink,
  CheckCircle2,
  FileText,
  ArrowLeft,
  Clock,
  Wallet,
  AlertTriangle,
} from "lucide-react";
import { OrgLogo } from "@/components/OrgLogo";
import { Tag } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { VerificationBadge, DeadlineBadge } from "@/components/badges";
import { SaveButton } from "@/components/SaveButton";
import { ButtonLink } from "@/components/ui/Button";
import {
  LiveMatchBadge,
  LiveMatchPanel,
  LiveSimilarGrid,
} from "@/components/opportunity/LiveMatch";
import {
  getOpportunity,
  publishedOpportunities,
} from "@/data/opportunities";
import { getOrganization } from "@/data/organizations";
import {
  opportunityTypeLabels,
  sectorLabels,
  workModeLabels,
} from "@/lib/labels";
import { formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return publishedOpportunities.map((o) => ({ id: o.id }));
}

export default function OpportunityDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const opp = getOpportunity(params.id);
  if (!opp) notFound();

  const org = getOrganization(opp.organizationId);

  const similar = publishedOpportunities
    .filter(
      (o) =>
        o.id !== opp.id && (o.type === opp.type || o.sector === opp.sector)
    )
    .slice(0, 2);

  return (
    <div className="space-y-6">
      <Link
        href="/opportunities"
        className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-muted hover:text-brand-700"
      >
        <ArrowLeft className="h-4 w-4 rotate-180" />
        العودة إلى الفرص
      </Link>

      {/* الترويسة */}
      <div className="rounded-3xl border border-border bg-surface p-6 shadow-soft sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            {org && (
              <OrgLogo text={org.logoText} color={org.brandColor} size="lg" />
            )}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Tag>{opportunityTypeLabels[opp.type]}</Tag>
                <span className="text-xs font-bold text-ink-muted">
                  {sectorLabels[opp.sector]}
                </span>
              </div>
              <h1 className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">
                {opp.title}
              </h1>
              <Link
                href={`/organizations/${org?.id}`}
                className="mt-1 inline-block text-base font-bold text-brand-700 hover:text-brand-800"
              >
                {org?.name}
              </Link>
            </div>
          </div>
          <LiveMatchBadge opp={opp} />
        </div>

        {/* معلومات سريعة */}
        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-6 sm:grid-cols-4">
          <QuickInfo
            icon={<MapPin className="h-4 w-4" />}
            label="الموقع"
            value={`${opp.city} · ${workModeLabels[opp.workMode]}`}
          />
          <QuickInfo
            icon={<Calendar className="h-4 w-4" />}
            label="آخر موعد"
            value={
              opp.comingSoon
                ? opp.applyWindow
                  ? `قريبًا · ${opp.applyWindow}`
                  : "قريبًا"
                : opp.rolling || !opp.deadline
                ? opp.applyWindow || "حسب إعلان الجهة"
                : formatDate(opp.deadline)
            }
          />
          <QuickInfo
            icon={<Briefcase className="h-4 w-4" />}
            label="النوع"
            value={opportunityTypeLabels[opp.type]}
          />
          {opp.durationMonths ? (
            <QuickInfo
              icon={<Clock className="h-4 w-4" />}
              label="المدة"
              value={`${opp.durationMonths} أشهر`}
            />
          ) : (
            <QuickInfo
              icon={<Layers className="h-4 w-4" />}
              label="القطاع"
              value={sectorLabels[opp.sector]}
            />
          )}
        </div>

        {/* الشارات + الأزرار */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <VerificationBadge status={opp.verification} />
          <DeadlineBadge
            deadline={opp.deadline}
            comingSoon={opp.comingSoon}
            rolling={opp.rolling}
            applyWindow={opp.applyWindow}
          />
          {opp.stipend && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-2.5 py-1 text-xs font-bold text-gold-700">
              <Wallet className="h-3.5 w-3.5" />
              {opp.stipend}
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* المحتوى الرئيسي */}
        <div className="space-y-6 lg:col-span-2">
          <Section title="نبذة عن الفرصة">
            <p className="leading-relaxed text-ink-soft">{opp.description}</p>
          </Section>

          <Section title="المهام والمسؤوليات">
            <BulletList items={opp.responsibilities} />
          </Section>

          <Section title="المتطلبات">
            <BulletList items={opp.requirements} />
          </Section>

          {opp.preferredQualifications.length > 0 && (
            <Section title="مؤهلات مفضّلة">
              <BulletList items={opp.preferredQualifications} muted />
            </Section>
          )}

          <Section title="المستندات المطلوبة">
            <div className="flex flex-wrap gap-2">
              {opp.requiredDocuments.map((d) => (
                <span
                  key={d}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sand-100 px-3 py-2 text-sm font-medium text-ink-soft"
                >
                  <FileText className="h-4 w-4 text-ink-muted" />
                  {d}
                </span>
              ))}
            </div>
          </Section>

          {/* طريقة التقديم */}
          <Card id="apply" className="border-brand-200 bg-brand-50/40 p-6">
            <h3 className="text-lg font-extrabold text-ink">طريقة التقديم</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {opp.applicationMethod}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              {(opp.applyUrl ?? opp.sourceUrl) && (
                <ButtonLink
                  href={(opp.applyUrl ?? opp.sourceUrl)!}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="lg"
                >
                  {opp.comingSoon
                    ? "تابع صفحة الإعلان الرسمية"
                    : opp.applyUrl
                    ? "قدّم الآن — صفحة التقديم المباشرة"
                    : "التقديم عبر الرابط الرسمي"}
                  <ExternalLink className="h-4 w-4" />
                </ButtonLink>
              )}
              <SaveButton size="md" label />
            </div>
            <div className="mt-4 flex items-start gap-2 rounded-xl bg-gold-50 p-3">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
              <p className="text-xs leading-relaxed text-ink-muted">
                تنبيه: قدّم دائمًا عبر القنوات الرسمية للجهة. سعي لا يستلم طلبات
                التقديم ولا يطلب أي رسوم. تحقّق من تفاصيل الفرصة من مصدرها الرسمي.
              </p>
            </div>
          </Card>
        </div>

        {/* العمود الجانبي — تحليل المطابقة (محسوب من الملف الحيّ) */}
        <div className="space-y-6">
          <LiveMatchPanel opp={opp} />
        </div>
      </div>

      {/* فرص مشابهة */}
      {similar.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-extrabold text-ink">فرص مشابهة</h2>
          <LiveSimilarGrid opps={similar} />
        </section>
      )}
    </div>
  );
}

function QuickInfo({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-1.5 text-ink-muted">
        {icon}
        <span className="text-xs font-bold">{label}</span>
      </div>
      <p className="mt-1 text-sm font-extrabold text-ink">{value}</p>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="p-6">
      <h3 className="mb-3 text-lg font-extrabold text-ink">{title}</h3>
      {children}
    </Card>
  );
}

function BulletList({ items, muted }: { items: string[]; muted?: boolean }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5">
          <CheckCircle2
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              muted ? "text-ink-muted" : "text-brand-600"
            }`}
          />
          <span className="text-sm leading-relaxed text-ink-soft">{item}</span>
        </li>
      ))}
    </ul>
  );
}
