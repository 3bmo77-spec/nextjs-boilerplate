"use client";

import { useState } from "react";
import {
  Sparkles,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
  Hash,
  User2,
  GraduationCap,
  Wrench,
  Languages,
  FolderGit2,
  Award,
  Briefcase,
  ShieldCheck,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { CVUploadCard } from "@/components/CVUploadCard";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/states";
import { ButtonLink } from "@/components/ui/Button";
import { analyzeCv } from "@/lib/cv-analysis";
import { useProfile } from "@/lib/profile-store";
import {
  degreeLevelLabels,
  languageLevelLabels,
  opportunityTypeLabels,
} from "@/lib/labels";

export default function CVPage() {
  const { profile: p, setCv } = useProfile();
  const [analyzed, setAnalyzed] = useState(!!p.cv);
  const analysis = analyzeCv(p);

  return (
    <div className="space-y-6">
      <PageHeader
        title="السيرة الذاتية وتحليلها"
        subtitle="ارفع سيرتك ليحلّلها سعي ويقترح تحسينات ترفع نسبة مطابقتك."
      />

      <CVUploadCard
        existingFile={p.cv?.fileName}
        onComplete={(meta) => {
          setCv({ ...meta, uploadedAt: new Date().toISOString().slice(0, 10) });
          setAnalyzed(true);
        }}
      />

      {/* تنبيه الخصوصية */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-sand-50 p-4">
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
        <p className="text-xs leading-relaxed text-ink-muted">
          خصوصيتك أولًا: لا تُعرض بيانات سيرتك الذاتية علنًا، وتُستخدم فقط لتحسين
          المطابقة. يمكنك حذف ملفك في أي وقت من الإعدادات.
        </p>
      </div>

      {analyzed && (
        <>
          {/* جاهزية مهنية */}
          <Card className="overflow-hidden">
            <div className="grid gap-6 p-6 sm:grid-cols-[auto_1fr] sm:items-center">
              <div className="flex flex-col items-center justify-center rounded-2xl bg-brand-50 p-5 text-center">
                <span className="text-4xl font-extrabold text-brand-700 tabular-nums">
                  {analysis.readinessScore}
                </span>
                <span className="text-xs font-bold text-ink-muted">
                  جاهزية مهنية / 100
                </span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-gold-500" />
                  <h3 className="text-lg font-extrabold text-ink">
                    ملخّص سعي لسيرتك
                  </h3>
                </div>
                <p className="mt-2 leading-relaxed text-ink-soft">
                  {analysis.summaryArabic}
                </p>
                <ProgressBar
                  value={analysis.readinessScore}
                  className="mt-4"
                  tone={analysis.readinessScore >= 80 ? "success" : "brand"}
                />
              </div>
            </div>
          </Card>

          {/* معاينة البيانات المستخرجة */}
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-extrabold text-ink">
              البيانات المستخرجة من سيرتك
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <ExtractRow icon={<User2 />} label="الاسم" value={p.fullName} />
              <ExtractRow
                icon={<GraduationCap />}
                label="الجامعة"
                value={p.university}
              />
              <ExtractRow icon={<Briefcase />} label="التخصص" value={p.major} />
              <ExtractRow
                icon={<Award />}
                label="المستوى"
                value={degreeLevelLabels[p.degreeLevel]}
              />
              <ExtractRow
                icon={<TrendingUp />}
                label="المعدل"
                value={`${p.gpa} من ${p.gpaScale}`}
              />
              <ExtractRow
                icon={<Languages />}
                label="اللغات"
                value={p.languages
                  .map((l) => `${l.name} (${languageLevelLabels[l.level]})`)
                  .join("، ")}
              />
            </div>

            <Divider />

            <ExtractBlock icon={<Wrench />} label="المهارات">
              <div className="flex flex-wrap gap-1.5">
                {p.skills.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            </ExtractBlock>

            <ExtractBlock icon={<FolderGit2 />} label="المشاريع">
              <ul className="space-y-1.5">
                {p.projects.map((pr) => (
                  <li key={pr.name} className="text-sm text-ink-soft">
                    <span className="font-bold text-ink">{pr.name}</span> —{" "}
                    {pr.description}
                  </li>
                ))}
              </ul>
            </ExtractBlock>

            <ExtractBlock icon={<Award />} label="الشهادات">
              <ul className="space-y-1 text-sm text-ink-soft">
                {p.certifications.map((c) => (
                  <li key={c.name}>
                    {c.name} — {c.issuer}
                  </li>
                ))}
              </ul>
            </ExtractBlock>

            <ExtractBlock icon={<Briefcase />} label="الخبرات">
              <ul className="space-y-1 text-sm text-ink-soft">
                {p.experience.map((e) => (
                  <li key={e.title}>
                    {e.title} — {e.org} ({e.period})
                  </li>
                ))}
              </ul>
            </ExtractBlock>
          </Card>

          {/* التحليل: قوة / ضعف / تحسينات */}
          <div className="grid gap-4 lg:grid-cols-2">
            <AnalysisList
              icon={<TrendingUp className="h-5 w-5" />}
              title="نقاط القوة"
              items={analysis.strengths}
              tone="success"
            />
            <AnalysisList
              icon={<AlertTriangle className="h-5 w-5" />}
              title="نقاط تحتاج تحسين"
              items={[...analysis.weaknesses, ...analysis.missingSections.map((m) => `قسم ناقص: ${m}`)]}
              tone="warning"
            />
          </div>

          <AnalysisList
            icon={<Lightbulb className="h-5 w-5" />}
            title="توصيات لتحسين سيرتك"
            items={analysis.improvements}
            tone="brand"
          />

          {/* كلمات مفتاحية + أنواع مقترحة */}
          <div className="grid gap-4 lg:grid-cols-2">
            <Card className="p-6">
              <div className="mb-3 flex items-center gap-2">
                <Hash className="h-5 w-5 text-brand-600" />
                <h3 className="text-base font-extrabold text-ink">
                  كلمات مفتاحية موصى بإضافتها
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {analysis.recommendedKeywords.map((k) => (
                  <span
                    key={k}
                    className="rounded-lg border border-dashed border-brand-300 bg-brand-50 px-2.5 py-1 text-sm font-medium text-brand-700"
                  >
                    {k}
                  </span>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <div className="mb-3 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-gold-500" />
                <h3 className="text-base font-extrabold text-ink">
                  أنواع الفرص المناسبة لك
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {analysis.suggestedOpportunityTypes.map((t) => (
                  <Tag key={t}>{opportunityTypeLabels[t]}</Tag>
                ))}
              </div>
              <ButtonLink
                href="/opportunities"
                variant="outline"
                size="sm"
                fullWidth
                className="mt-4"
              >
                استكشف الفرص المطابقة
              </ButtonLink>
            </Card>
          </div>
        </>
      )}
    </div>
  );
}

function ExtractRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-sand-100 text-ink-muted [&>svg]:h-4 [&>svg]:w-4">
        {icon}
      </span>
      <div className="min-w-0">
        <div className="text-xs font-bold text-ink-muted">{label}</div>
        <div className="text-sm font-bold text-ink">{value}</div>
      </div>
    </div>
  );
}

function ExtractBlock({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-4">
      <div className="mb-2 flex items-center gap-2 text-ink-soft [&>svg]:h-4 [&>svg]:w-4">
        {icon}
        <span className="text-sm font-extrabold">{label}</span>
      </div>
      {children}
    </div>
  );
}

function Divider() {
  return <div className="my-5 border-t border-border" />;
}

function AnalysisList({
  icon,
  title,
  items,
  tone,
}: {
  icon: React.ReactNode;
  title: string;
  items: string[];
  tone: "success" | "warning" | "brand";
}) {
  const tones = {
    success: "bg-success/10 text-success",
    warning: "bg-gold-100 text-gold-700",
    brand: "bg-brand-50 text-brand-600",
  };
  const dot = {
    success: "bg-success",
    warning: "bg-gold-500",
    brand: "bg-brand-600",
  };
  return (
    <Card className="p-6">
      <div className="mb-3 flex items-center gap-2.5">
        <span className={`grid h-10 w-10 place-items-center rounded-xl ${tones[tone]}`}>
          {icon}
        </span>
        <h3 className="text-base font-extrabold text-ink">{title}</h3>
      </div>
      <ul className="space-y-2.5">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-ink-soft">
            <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${dot[tone]}`} />
            {item}
          </li>
        ))}
      </ul>
    </Card>
  );
}
