"use client";

import { useEffect, useState, type ReactNode } from "react";
import { X, Save } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field, Input, Textarea, Select } from "@/components/ui/Field";
import { UniversitySelect } from "@/components/UniversitySelect";
import { Tag } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { useProfile } from "@/lib/profile-store";
import { useLocale } from "@/lib/i18n/locale";
import { useLabels } from "@/lib/i18n/labels";
import type {
  CandidateProfile,
  DegreeLevel,
  LanguageLevel,
  OpportunityType,
} from "@/lib/types";

const degreeLevelKeys: DegreeLevel[] = [
  "high_school",
  "diploma",
  "bachelor",
  "master",
  "phd",
];
const languageLevelKeys: LanguageLevel[] = [
  "none",
  "basic",
  "intermediate",
  "advanced",
  "native",
];
const opportunityTypeKeys: OpportunityType[] = [
  "training",
  "tamheer",
  "graduate_program",
  "fresh_grad",
  "entry_level",
  "end_with_employment",
  "military_college",
  "military_job",
  "government",
  "semi_government",
  "private",
];

/** يستخرج مستوى الإنجليزية الحالي من قائمة اللغات */
function currentEnglish(p: CandidateProfile): LanguageLevel {
  return p.languages.find((l) => l.name.includes("نجليز"))?.level ?? "none";
}

/**
 * نموذج تعديل الملف الشخصي — يعدّل الحقول التي يعتمد عليها محرّك المطابقة
 * (التخصص، المعدل، المستوى، المهارات، المدن، الإنجليزية…). الحفظ محليّ
 * فوري وينعكس على التوصيات وصفحات الفرص.
 */
export function ProfileEditDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { profile, updateProfile } = useProfile();
  const { t, lang } = useLocale();
  const L = useLabels();

  const [form, setForm] = useState(() => seed(profile));

  // أعِد تعبئة النموذج من الملف الحالي عند كل فتح
  useEffect(() => {
    if (open) setForm(seed(profile));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // أغلق بمفتاح Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  function set<K extends keyof FormState>(key: K, val: FormState[K]) {
    setForm((f) => ({ ...f, [key]: val }));
  }

  function toggleInterest(t: OpportunityType) {
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(t)
        ? f.interests.filter((x) => x !== t)
        : [...f.interests, t],
    }));
  }

  function handleSave() {
    const skills = splitList(form.skills);
    const preferredCities = splitList(form.preferredCities);

    // ادمج مستوى الإنجليزية في قائمة اللغات
    const languages = [...profile.languages];
    const engIdx = languages.findIndex((l) => l.name.includes("نجليز"));
    if (engIdx >= 0) {
      languages[engIdx] = { ...languages[engIdx], level: form.englishLevel };
    } else {
      languages.push({ name: "الإنجليزية", level: form.englishLevel });
    }

    updateProfile({
      fullName: form.fullName.trim() || profile.fullName,
      headline: form.headline.trim(),
      city: form.city.trim(),
      university: form.university.trim(),
      major: form.major.trim(),
      degreeLevel: form.degreeLevel,
      gpa: clampGpa(parseFloat(form.gpa), form.gpaScale),
      gpaScale: form.gpaScale,
      graduationDate: form.graduationDate,
      availabilityDate: form.availabilityDate,
      preferredCities,
      skills,
      interests: form.interests,
      languages,
      trainingRequirements: form.trainingRequirements.trim() || undefined,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div
        className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="تعديل الملف الشخصي"
        className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-surface shadow-lift sm:rounded-3xl"
      >
        {/* الترويسة */}
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-lg font-extrabold text-ink">{t("profile.edit")}</h2>
          <button
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-xl bg-sand-100 text-ink-muted hover:bg-sand-200"
            aria-label={t("common.close")}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* المحتوى */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">
          <Section title={t("profile.personalInfo")}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t("profile.fullName")} required>
                <Input
                  value={form.fullName}
                  onChange={(e) => set("fullName", e.target.value)}
                />
              </Field>
              <Field label={t("profile.city")}>
                <Input
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                />
              </Field>
              <Field label={t("profile.headline")} hint={t("profile.headlineHint")}>
                <Input
                  value={form.headline}
                  onChange={(e) => set("headline", e.target.value)}
                />
              </Field>
              <Field label={t("profile.prefCities")} hint={t("profile.commaHint")}>
                <Input
                  value={form.preferredCities}
                  onChange={(e) => set("preferredCities", e.target.value)}
                />
              </Field>
            </div>
          </Section>

          <Section title={t("profile.academicInfo")}>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label={t("onb.university")} hint={t("profile.universityHint")}>
                <UniversitySelect
                  value={form.university}
                  onChange={(v) => set("university", v)}
                  lang={lang}
                />
              </Field>
              <Field label={t("profile.major")} required hint={t("profile.majorHint")}>
                <Input
                  value={form.major}
                  onChange={(e) => set("major", e.target.value)}
                />
              </Field>
              <Field label={t("profile.degreeLevel")}>
                <Select
                  value={form.degreeLevel}
                  onChange={(e) =>
                    set("degreeLevel", e.target.value as DegreeLevel)
                  }
                >
                  {degreeLevelKeys.map((d) => (
                    <option key={d} value={d}>
                      {L.degree(d)}
                    </option>
                  ))}
                </Select>
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label={t("profile.gpa")}>
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    max={form.gpaScale}
                    value={form.gpa}
                    onChange={(e) => set("gpa", e.target.value)}
                  />
                </Field>
                <Field label={t("common.of")}>
                  <Select
                    value={String(form.gpaScale)}
                    onChange={(e) =>
                      set("gpaScale", Number(e.target.value) as 4 | 5)
                    }
                  >
                    <option value="5">5</option>
                    <option value="4">4</option>
                  </Select>
                </Field>
              </div>
              <Field label={t("profile.gradDate")}>
                <Input
                  type="date"
                  value={form.graduationDate}
                  onChange={(e) => set("graduationDate", e.target.value)}
                />
              </Field>
              <Field label={t("profile.availDate")}>
                <Input
                  type="date"
                  value={form.availabilityDate}
                  onChange={(e) => set("availabilityDate", e.target.value)}
                />
              </Field>
            </div>
          </Section>

          <Section title={t("profile.skillsLang")}>
            <Field label={t("profile.skills")} hint={t("profile.skillsHint")}>
              <Textarea
                value={form.skills}
                onChange={(e) => set("skills", e.target.value)}
              />
            </Field>
            <div className="mt-4">
              <Field label={t("profile.englishLevel")}>
                <Select
                  value={form.englishLevel}
                  onChange={(e) =>
                    set("englishLevel", e.target.value as LanguageLevel)
                  }
                >
                  {languageLevelKeys.map((l) => (
                    <option key={l} value={l}>
                      {L.languageLevel(l)}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>
          </Section>

          <Section title={t("profile.interestsTitle")}>
            <div className="flex flex-wrap gap-2">
              {opportunityTypeKeys.map((ot) => {
                const active = form.interests.includes(ot);
                return (
                  <button
                    key={ot}
                    type="button"
                    onClick={() => toggleInterest(ot)}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-sm font-bold transition-colors",
                      active
                        ? "bg-brand-600 text-white"
                        : "bg-sand-100 text-ink-soft hover:bg-sand-200"
                    )}
                  >
                    {L.oppType(ot)}
                  </button>
                );
              })}
            </div>
            {form.interests.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {form.interests.map((ot) => (
                  <Tag key={ot}>{L.oppType(ot)}</Tag>
                ))}
              </div>
            )}
          </Section>

          <Section title={t("profile.trainingReqTitle")}>
            <Field label={t("profile.trainingReqLabel")}>
              <Textarea
                value={form.trainingRequirements}
                onChange={(e) => set("trainingRequirements", e.target.value)}
                placeholder={t("profile.trainingReqHint")}
              />
            </Field>
          </Section>
        </div>

        {/* أزرار */}
        <div className="flex items-center justify-end gap-3 border-t border-border bg-sand-50/60 px-6 py-4">
          <Button variant="subtle" onClick={onClose}>
            {t("common.cancel")}
          </Button>
          <Button variant="primary" onClick={handleSave}>
            <Save className="h-4 w-4" />
            {t("common.saveChanges")}
          </Button>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section>
      <h3 className="mb-3 text-sm font-extrabold text-brand-700">{title}</h3>
      {children}
    </section>
  );
}

/* ---------------- مساعدات ---------------- */

interface FormState {
  fullName: string;
  headline: string;
  city: string;
  preferredCities: string;
  university: string;
  major: string;
  degreeLevel: DegreeLevel;
  gpa: string;
  gpaScale: 4 | 5;
  graduationDate: string;
  availabilityDate: string;
  skills: string;
  englishLevel: LanguageLevel;
  interests: OpportunityType[];
  trainingRequirements: string;
}

function seed(p: CandidateProfile): FormState {
  return {
    fullName: p.fullName,
    headline: p.headline,
    city: p.city,
    preferredCities: p.preferredCities.join("، "),
    university: p.university,
    major: p.major,
    degreeLevel: p.degreeLevel,
    gpa: String(p.gpa),
    gpaScale: p.gpaScale,
    graduationDate: p.graduationDate,
    availabilityDate: p.availabilityDate,
    skills: p.skills.join("، "),
    englishLevel: currentEnglish(p),
    interests: [...p.interests],
    trainingRequirements: p.trainingRequirements ?? "",
  };
}

function splitList(s: string): string[] {
  return s
    .split(/[,،\n]/)
    .map((x) => x.trim())
    .filter(Boolean);
}

function clampGpa(v: number, scale: 4 | 5): number {
  if (Number.isNaN(v)) return 0;
  return Math.min(scale, Math.max(0, v));
}
