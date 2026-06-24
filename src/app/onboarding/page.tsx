"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Field, Input, Select } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { CVUploadCard } from "@/components/CVUploadCard";
import { UniversitySelect } from "@/components/UniversitySelect";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ProgressBar } from "@/components/states";
import { cn } from "@/lib/utils";
import { useLocale } from "@/lib/i18n/locale";
import { useLabels } from "@/lib/i18n/labels";
import type { DegreeLevel, OpportunityType } from "@/lib/types";

const cities = ["الرياض", "جدة", "الدمام", "الجبيل", "الخبر", "الظهران", "تبوك"];
const citiesEn: Record<string, string> = {
  الرياض: "Riyadh",
  جدة: "Jeddah",
  الدمام: "Dammam",
  الجبيل: "Jubail",
  الخبر: "Khobar",
  الظهران: "Dhahran",
  تبوك: "Tabuk",
};
const interestTypes: OpportunityType[] = [
  "training",
  "tamheer",
  "graduate_program",
  "fresh_grad",
  "government",
];
const degreeLevels: DegreeLevel[] = [
  "high_school",
  "diploma",
  "bachelor",
  "master",
  "phd",
];

export default function OnboardingPage() {
  const router = useRouter();
  const { t, lang } = useLocale();
  const L = useLabels();
  const steps = [t("onb.step1"), t("onb.step2"), t("onb.step3")];

  const [step, setStep] = useState(0);
  const [interests, setInterests] = useState<OpportunityType[]>(["training"]);
  const [prefCities, setPrefCities] = useState<string[]>(["الرياض"]);
  const [university, setUniversity] = useState(
    "جامعة الملك فهد للبترول والمعادن"
  );
  const [gpaScale, setGpaScale] = useState<4 | 5>(5);

  const progress = ((step + 1) / steps.length) * 100;
  // الأسهم تتبع اتجاه اللغة
  const BackIcon = lang === "ar" ? ArrowRight : ArrowLeft;
  const NextIcon = lang === "ar" ? ArrowLeft : ArrowRight;

  function next() {
    if (step < steps.length - 1) setStep((s) => s + 1);
    else router.push("/dashboard");
  }
  function back() {
    if (step > 0) setStep((s) => s - 1);
  }

  function toggle<T>(arr: T[], v: T, setter: (x: T[]) => void) {
    setter(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container-app flex h-16 items-center justify-between">
        <Logo />
        <div className="flex items-center gap-2">
          <LanguageToggle variant="compact" />
          <button
            onClick={() => router.push("/dashboard")}
            className="text-sm font-bold text-ink-muted hover:text-ink"
          >
            {t("common.skip")}
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-xl px-4 py-8">
        {/* مؤشر الخطوات */}
        <div className="mb-8">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-sm font-extrabold text-brand-700">
              {t("onb.step")} {step + 1} {t("common.of")} {steps.length}
            </span>
            <span className="text-sm font-bold text-ink-muted">
              {steps[step]}
            </span>
          </div>
          <ProgressBar value={progress} />
        </div>

        <div className="rounded-3xl border border-border bg-surface p-6 shadow-card sm:p-8">
          {step === 0 && (
            <div className="space-y-4">
              <Header title={t("onb.acadTitle")} desc={t("onb.acadDesc")} />
              <Field
                label={t("onb.university")}
                required
                hint={t("onb.universityHint")}
              >
                <UniversitySelect
                  value={university}
                  onChange={setUniversity}
                  lang={lang}
                />
              </Field>
              <Field label={t("onb.major")} required>
                <Input
                  placeholder={t("onb.majorPlaceholder")}
                  defaultValue="الهندسة الكيميائية"
                />
              </Field>
              <Field label={t("onb.degreeLevel")} required>
                <Select defaultValue="bachelor">
                  {degreeLevels.map((d) => (
                    <option key={d} value={d}>
                      {L.degree(d)}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label={t("onb.gpa")} required>
                <div className="flex items-center gap-3">
                  <div className="min-w-0 flex-1">
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      max={gpaScale}
                      defaultValue="4.2"
                    />
                  </div>
                  <span className="shrink-0 text-sm font-bold text-ink-muted">
                    {t("common.of")}
                  </span>
                  <div className="w-24 shrink-0">
                    <Select
                      value={String(gpaScale)}
                      onChange={(e) =>
                        setGpaScale(Number(e.target.value) as 4 | 5)
                      }
                    >
                      <option value="5">5</option>
                      <option value="4">4</option>
                    </Select>
                  </div>
                </div>
              </Field>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <Header
                title={t("onb.interestsTitle")}
                desc={t("onb.interestsDesc")}
              />
              <div>
                <span className="mb-2.5 block text-sm font-bold text-ink-soft">
                  {t("onb.oppTypes")}
                </span>
                <div className="flex flex-wrap gap-2">
                  {interestTypes.map((it) => (
                    <Chip
                      key={it}
                      active={interests.includes(it)}
                      onClick={() => toggle(interests, it, setInterests)}
                    >
                      {L.oppType(it)}
                    </Chip>
                  ))}
                </div>
              </div>
              <div>
                <span className="mb-2.5 block text-sm font-bold text-ink-soft">
                  {t("onb.prefCities")}
                </span>
                <div className="flex flex-wrap gap-2">
                  {cities.map((c) => (
                    <Chip
                      key={c}
                      active={prefCities.includes(c)}
                      onClick={() => toggle(prefCities, c, setPrefCities)}
                    >
                      {lang === "ar" ? c : citiesEn[c] ?? c}
                    </Chip>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <Header title={t("onb.cvTitle")} desc={t("onb.cvDesc")} />
              <CVUploadCard />
            </div>
          )}

          <div className="mt-8 flex items-center justify-between gap-3">
            <Button
              variant="ghost"
              onClick={back}
              disabled={step === 0}
              className={cn(step === 0 && "invisible")}
            >
              <BackIcon className="h-4 w-4" />
              {t("common.back")}
            </Button>
            <Button onClick={next} size="lg">
              {step === steps.length - 1 ? (
                <>
                  {t("onb.finish")}
                  <Check className="h-5 w-5" />
                </>
              ) : (
                <>
                  {t("common.next")}
                  <NextIcon className="h-5 w-5" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="mb-2">
      <h2 className="text-xl font-extrabold text-ink">{title}</h2>
      <p className="mt-1.5 text-sm text-ink-soft">{desc}</p>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border-2 px-3.5 py-2 text-sm font-bold transition-all",
        active
          ? "border-brand-500 bg-brand-50 text-brand-700"
          : "border-border bg-surface text-ink-soft hover:border-brand-200"
      )}
    >
      {active && <Check className="h-3.5 w-3.5" />}
      {children}
    </button>
  );
}
