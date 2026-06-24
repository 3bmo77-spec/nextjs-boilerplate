"use client";

import { cn } from "@/lib/utils";
import {
  opportunityTypeLabels,
  sectorLabels,
  degreeLevelLabels,
  workModeLabels,
} from "@/lib/labels";
import type {
  OpportunityType,
  Sector,
  DegreeLevel,
  WorkMode,
} from "@/lib/types";
import { RotateCcw } from "lucide-react";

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

const cities = [
  "الرياض",
  "جدة",
  "الدمام",
  "الجبيل",
  "الخبر",
  "الظهران",
  "تبوك",
  "أملج",
];

const majors = [
  "الهندسة الكيميائية",
  "الهندسة الميكانيكية",
  "الهندسة المدنية",
  "علوم الحاسب",
  "هندسة البرمجيات",
  "المالية",
  "إدارة الأعمال",
  "الاقتصاد",
  "علم البيانات",
];

export function FilterSidebar({
  filters,
  onChange,
  onReset,
}: {
  filters: FilterState;
  onChange: (f: FilterState) => void;
  onReset: () => void;
}) {
  function set<K extends keyof FilterState>(key: K, value: FilterState[K]) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h3 className="text-base font-extrabold text-ink">تصفية النتائج</h3>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-bold text-ink-muted hover:text-brand-700"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          إعادة تعيين
        </button>
      </div>

      <Select
        label="المدينة"
        value={filters.city}
        onChange={(v) => set("city", v)}
        options={cities.map((c) => ({ value: c, label: c }))}
        placeholder="كل المدن"
      />

      <Select
        label="التخصص"
        value={filters.major}
        onChange={(v) => set("major", v)}
        options={majors.map((m) => ({ value: m, label: m }))}
        placeholder="كل التخصصات"
      />

      <Select
        label="نوع الفرصة"
        value={filters.type}
        onChange={(v) => set("type", v as FilterState["type"])}
        options={Object.entries(opportunityTypeLabels).map(([value, label]) => ({
          value,
          label,
        }))}
        placeholder="كل الأنواع"
      />

      <Select
        label="القطاع"
        value={filters.sector}
        onChange={(v) => set("sector", v as FilterState["sector"])}
        options={Object.entries(sectorLabels).map(([value, label]) => ({
          value,
          label,
        }))}
        placeholder="كل القطاعات"
      />

      <Select
        label="المستوى الدراسي"
        value={filters.degree}
        onChange={(v) => set("degree", v as FilterState["degree"])}
        options={Object.entries(degreeLevelLabels).map(([value, label]) => ({
          value,
          label,
        }))}
        placeholder="كل المستويات"
      />

      <Select
        label="نمط العمل"
        value={filters.workMode}
        onChange={(v) => set("workMode", v as FilterState["workMode"])}
        options={Object.entries(workModeLabels).map(([value, label]) => ({
          value,
          label,
        }))}
        placeholder="الكل"
      />

      <div className="space-y-2.5 border-t border-border pt-4">
        <Toggle
          label="لا تتطلب خبرة"
          checked={filters.noExperience}
          onChange={(v) => set("noExperience", v)}
        />
        <Toggle
          label="مناسبة لحديثي التخرج"
          checked={filters.freshGrad}
          onChange={(v) => set("freshGrad", v)}
        />
        <Toggle
          label="منتهية بالتوظيف"
          checked={filters.endsWithEmployment}
          onChange={(v) => set("endsWithEmployment", v)}
        />
        <Toggle
          label="الموثّقة فقط"
          checked={filters.verifiedOnly}
          onChange={(v) => set("verifiedOnly", v)}
        />
        <Toggle
          label="عالية المطابقة فقط"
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
