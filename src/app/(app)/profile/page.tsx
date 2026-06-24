"use client";

import { useState } from "react";
import {
  MapPin,
  GraduationCap,
  Calendar,
  Languages,
  Wrench,
  FolderGit2,
  Award,
  Briefcase,
  Link2,
  FileText,
  Pencil,
  CheckCircle2,
  CircleDashed,
  Target,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { ProgressBar } from "@/components/states";
import { ProfileEditDialog } from "@/components/profile/ProfileEditDialog";
import { useProfile } from "@/lib/profile-store";
import { profileCompletion } from "@/data/profile";
import {
  degreeLevelLabels,
  languageLevelLabels,
  opportunityTypeLabels,
} from "@/lib/labels";
import { formatDate, gpaPercent } from "@/lib/utils";

export default function ProfilePage() {
  const { profile: p } = useProfile();
  const [editOpen, setEditOpen] = useState(false);
  const completion = profileCompletion(p);

  return (
    <div className="space-y-6">
      <ProfileEditDialog open={editOpen} onClose={() => setEditOpen(false)} />
      <PageHeader
        title="ملفي الشخصي"
        subtitle="هذه البيانات يعتمد عليها سعي لمطابقتك بالفرص — كلّما اكتملت، تحسّنت النتائج."
        action={
          <Button variant="outline" size="sm" onClick={() => setEditOpen(true)}>
            <Pencil className="h-4 w-4" />
            تعديل الملف
          </Button>
        }
      />

      {/* ترويسة الملف */}
      <Card className="overflow-hidden">
        <div className="brand-gradient h-20" />
        <div className="px-6 pb-6">
          <div className="-mt-10 flex flex-wrap items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-gold-100 text-2xl font-extrabold text-gold-700 ring-4 ring-surface">
                {p.fullName.charAt(0)}
              </div>
              <div className="pb-1">
                <h2 className="text-xl font-extrabold text-ink sm:text-2xl">
                  {p.fullName}
                </h2>
                <p className="text-sm font-medium text-ink-muted">
                  {p.headline}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <MetaItem
              icon={<GraduationCap className="h-4 w-4" />}
              label="الجامعة"
              value={p.university}
            />
            <MetaItem
              icon={<Briefcase className="h-4 w-4" />}
              label="التخصص"
              value={`${p.major} · ${degreeLevelLabels[p.degreeLevel]}`}
            />
            <MetaItem
              icon={<Target className="h-4 w-4" />}
              label="المعدل"
              value={`${p.gpa} من ${p.gpaScale} (${gpaPercent(p.gpa, p.gpaScale)}%)`}
            />
            <MetaItem
              icon={<MapPin className="h-4 w-4" />}
              label="المدينة"
              value={p.city}
            />
            <MetaItem
              icon={<Calendar className="h-4 w-4" />}
              label="التخرّج المتوقع"
              value={formatDate(p.graduationDate)}
            />
            <MetaItem
              icon={<Calendar className="h-4 w-4" />}
              label="جاهز للعمل من"
              value={formatDate(p.availabilityDate)}
            />
            <MetaItem
              icon={<MapPin className="h-4 w-4" />}
              label="المدن المفضّلة"
              value={p.preferredCities.join("، ")}
            />
            <MetaItem
              icon={<FileText className="h-4 w-4" />}
              label="السيرة الذاتية"
              value={p.cv ? p.cv.fileName : "غير مرفوعة"}
            />
          </div>
        </div>
      </Card>

      {/* اكتمال الملف */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-extrabold text-ink">اكتمال الملف</h3>
            <p className="mt-1 text-sm text-ink-muted">
              أكمل العناصر الناقصة لرفع جودة المطابقة.
            </p>
          </div>
          <span className="text-3xl font-extrabold text-brand-700 tabular-nums">
            {completion.percent}%
          </span>
        </div>
        <ProgressBar
          value={completion.percent}
          className="mt-4"
          tone={completion.percent >= 80 ? "success" : "brand"}
        />
        {completion.missing.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {completion.missing.map((m) => (
              <span
                key={m}
                className="inline-flex items-center gap-1.5 rounded-lg bg-gold-50 px-2.5 py-1 text-xs font-bold text-gold-700"
              >
                <CircleDashed className="h-3.5 w-3.5" />
                {m}
              </span>
            ))}
          </div>
        )}
      </Card>

      {/* الاهتمامات */}
      <SectionCard
        icon={<Target className="h-5 w-5" />}
        title="أنواع الفرص المهتم بها"
      >
        <div className="flex flex-wrap gap-2">
          {p.interests.map((i) => (
            <Tag key={i}>{opportunityTypeLabels[i]}</Tag>
          ))}
        </div>
      </SectionCard>

      {/* المهارات واللغات */}
      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard icon={<Wrench className="h-5 w-5" />} title="المهارات">
          <div className="flex flex-wrap gap-2">
            {p.skills.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
        </SectionCard>

        <SectionCard icon={<Languages className="h-5 w-5" />} title="اللغات">
          <ul className="space-y-2">
            {p.languages.map((l) => (
              <li
                key={l.name}
                className="flex items-center justify-between text-sm"
              >
                <span className="font-bold text-ink">{l.name}</span>
                <span className="text-ink-muted">
                  {languageLevelLabels[l.level]}
                </span>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      {/* المشاريع */}
      <SectionCard icon={<FolderGit2 className="h-5 w-5" />} title="المشاريع">
        <ul className="space-y-3">
          {p.projects.map((pr) => (
            <li key={pr.name} className="rounded-xl bg-sand-50 p-4">
              <div className="font-extrabold text-ink">{pr.name}</div>
              <p className="mt-1 text-sm text-ink-soft">{pr.description}</p>
            </li>
          ))}
        </ul>
      </SectionCard>

      {/* الشهادات والخبرات */}
      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard icon={<Award className="h-5 w-5" />} title="الشهادات">
          <ul className="space-y-2.5">
            {p.certifications.map((c) => (
              <li key={c.name} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span className="text-sm text-ink-soft">
                  <span className="font-bold text-ink">{c.name}</span> — {c.issuer}
                </span>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard icon={<Briefcase className="h-5 w-5" />} title="الخبرات">
          <ul className="space-y-2.5">
            {p.experience.map((e) => (
              <li key={e.title} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                <span className="text-sm text-ink-soft">
                  <span className="font-bold text-ink">{e.title}</span> — {e.org}{" "}
                  <span className="text-ink-muted">({e.period})</span>
                </span>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      {/* الروابط ومتطلبات التدريب */}
      <div className="grid gap-6 lg:grid-cols-2">
        <SectionCard icon={<Link2 className="h-5 w-5" />} title="روابط">
          <div className="flex flex-wrap gap-2">
            {p.links.map((l) => (
              <a
                key={l.label}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-2 text-sm font-bold text-brand-700 hover:bg-brand-50"
              >
                <Link2 className="h-4 w-4" />
                {l.label}
              </a>
            ))}
          </div>
        </SectionCard>

        {p.trainingRequirements && (
          <SectionCard
            icon={<FileText className="h-5 w-5" />}
            title="متطلبات التدريب الجامعية"
          >
            <p className="text-sm leading-relaxed text-ink-soft">
              {p.trainingRequirements}
            </p>
          </SectionCard>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/cv" variant="primary">
          <FileText className="h-4 w-4" />
          تحديث السيرة الذاتية
        </ButtonLink>
        <ButtonLink href="/opportunities" variant="outline">
          <Briefcase className="h-4 w-4" />
          استكشف الفرص المطابقة
        </ButtonLink>
      </div>
    </div>
  );
}

function MetaItem({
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
      <p className="mt-1 text-sm font-bold text-ink">{value}</p>
    </div>
  );
}

function SectionCard({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="p-6">
      <div className="mb-4 flex items-center gap-2 text-ink">
        <span className="text-brand-600">{icon}</span>
        <h3 className="text-lg font-extrabold">{title}</h3>
      </div>
      {children}
    </Card>
  );
}
