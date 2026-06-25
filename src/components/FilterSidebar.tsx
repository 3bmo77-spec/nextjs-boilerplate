"use client";

import { cn } from "@/lib/utils";
import type {
  OpportunityType,
  Sector,
  DegreeLevel,
  WorkMode,
} from "@/lib/types";
import { RotateCcw } from "lucide-react";
import { useLocale } from "@/lib/i18n/locale";
import { useLabels } from "@/lib/i18n/labels";
import { saudiCities, majors as majorsList } from "@/data/taxonomy";

export interface FilterState {
  city: string;
  major: string;
  type: OpportunityType | "";
  sector: Sector | "";
  degree: DegreeLevel | "";
  workMode: WorkMode | "";
  noExperience: boolean;
  freshGrad: boolean;
  endsWithEmployment: boolean;
  verifiedOnly: boolean;
  highlyMatchedOnly: boolean;
}

export const emptyFilters: FilterState = {
  city: "",
  major: "",
  type: "",
  sector: "",
  degree: "",
  workMode: "",
  noExperience: false,
  freshGrad: false,
  endsWithEmployment: false,
  verifiedOnly: false,
  highlyMatchedOnly: false,
};

const SECTOR_KEYS: Sector[] = [
  "energy",
  "petrochemicals",
  "technology",
  "banking",
  "consulting",
  "healthcare",
  "defense",
  "aviation",
  "government",
  "semi_government",
  "pif",
  "education",
  "industry",
  "logistics",
];
const TYPE_KEYS: OpportunityType[] = [
  "training",
  "tamheer",
  "graduate_program",
  "fresh_grad",
  "end_with_employment",
  "military_college",
  "military_job",
  "government",
  "semi_government",
  "private",
];
const DEGREE_KEYS: DegreeLevel[] = [
  "high_school",
  "diploma",
  "bachelor",
  "master",
  "phd",
];
const WORKMODE_KEYS: WorkMode[] = ["onsite", "remote", "hybrid"];

export function FilterSidebar({
  filters,
  onChange,
  onReset,
}: {
  filters: FilterState;
  onChange: (f: FilterState) => void;
  onReset: () => void;
}) {
  const { t, lang } = useLocale();
  const L = useLabels();
  const ar = lang === "ar";

  function set<K extends keyof FilterState>(key: K, value: FilterState[K]) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-extrabold text-ink">{t("opps.filters")}</h3>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-bold text-ink-muted hover:text-brand-700"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {t("opps.clearFilters")}
        </button>
      </div>

      <Select
        label={t("profile.city")}
        value={filters.city}
        onChange={(v) => set("city", v)}
        options={saudiCities.map((c) => ({ value: c.ar, label: ar ? c.ar : c.en }))}
        placeholder={ar ? "كل المدن" : "All cities"}
      />

      <Select
        label={t("onb.major")}
        value={filters.major}
        onChange={(v) => set("major", v)}
        options={majorsList.map((m) => ({ value: m.ar, label: ar ? m.ar : m.en }))}
        placeholder={ar ? "كل التخصصات" : "All majors"}
      />

      <Select
        label={ar ? "نوع الفرصة" : "Opportunity type"}
        value={filters.type}
        onChange={(v) => set("type", v as FilterState["type"])}
        options={TYPE_KEYS.map((value) => ({ value, label: L.oppType(value) }))}
        placeholder={ar ? "كل الأنواع" : "All types"}
      />

      <Select
        label={ar ? "القطاع" : "Sector"}
        value={filters.sector}
        onChange={(v) => set("sector", v as FilterState["sector"])}
        options={SECTOR_KEYS.map((value) => ({ value, label: L.sector(value) }))}
        placeholder={ar ? "كل القطاعات" : "All sectors"}
      />

      <Select
        label={t("onb.degreeLevel")}
        value={filters.degree}
        onChange={(v) => set("degree", v as FilterState["degree"])}
        options={DEGREE_KEYS.map((value) => ({ value, label: L.degree(value) }))}
        placeholder={ar ? "كل المستويات" : "All levels"}
      />

      <Select
        label={ar ? "نمط العمل" : "Work mode"}
        value={filters.workMode}
        onChange={(v) => set("workMode", v as FilterState["workMode"])}
        options={WORKMODE_KEYS.map((value) => ({ value, label: L.workMode(value) }))}
        placeholder={ar ? "الكل" : "All"}
      />

      <div className="space-y-2.5 border-t border-border pt-4">
        <Toggle
          label={ar ? "لا تتطلب خبرة" : "No experience required"}
          checked={filters.noExperience}
          onChange={(v) => set("noExperience", v)}
        />
        <Toggle
          label={ar ? "مناسبة لحديثي التخرج" : "Fresh-grad friendly"}
          checked={filters.freshGrad}
          onChange={(v) => set("freshGrad", v)}
        />
        <Toggle
          label={ar ? "منتهية بالتوظيف" : "Ends with employment"}
          checked={filters.endsWithEmployment}
          onChange={(v) => set("endsWithEmployment", v)}
        />
        <Toggle
          label={ar ? "الموثّقة فقط" : "Verified only"}
          checked={filters.verifiedOnly}
          onChange={(v) => set("verifiedOnly", v)}
        />
        <Toggle
          label={ar ? "عالية المطابقة فقط" : "High match only"}
          checked={filters.highlyMatchedOnly}
          onChange={(v) => set("highlyMatchedOnly", v)}
        />
      </div>
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  placeholder: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold text-ink-soft">
        {label}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 w-full rounded-xl border border-border bg-surface px-3 text-sm font-medium text-ink outline-none transition-colors focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20"
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-3 text-start"
    >
      <span className="text-sm font-medium text-ink-soft">{label}</span>
      <span
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors",
          checked ? "bg-brand-600" : "bg-sand-200"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all",
            checked ? "right-0.5" : "right-[22px]"
          )}
        />
      </span>
    </button>
  );
}
