"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  searchUniversities,
  universities,
  universityGroupLabels,
  type University,
} from "@/data/universities";

const fieldBase =
  "h-11 w-full rounded-xl border border-border bg-surface px-3.5 text-sm font-medium text-ink outline-none transition-colors placeholder:text-ink-muted focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20";

/**
 * قائمة منسدلة قابلة للبحث لاختيار الجامعة — تتفادى الأخطاء الإملائية
 * واختصارات الأسماء. تبحث بالعربية والإنجليزية، وتعرض الاسم حسب لغة الواجهة،
 * وتسمح بإدخال «أخرى» يدويًا كحل أخير.
 */
export function UniversitySelect({
  value,
  onChange,
  lang = "ar",
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  lang?: "ar" | "en";
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const wrapRef = useRef<HTMLDivElement>(null);

  const display = (u: University) => (lang === "en" ? u.en : u.ar);

  // اعرض القيمة المختارة بلغة الواجهة الحالية مهما كانت لغة تخزينها
  const displayValue = useMemo(() => {
    if (!value) return "";
    const found = universities.find((u) => u.ar === value || u.en === value);
    return found ? display(found) : value;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, lang]);

  const results = useMemo(() => searchUniversities(query, 40), [query]);

  // جمّع النتائج حسب التصنيف للعرض
  const grouped = useMemo(() => {
    const map = new Map<string, University[]>();
    for (const u of results) {
      const arr = map.get(u.group) ?? [];
      arr.push(u);
      map.set(u.group, arr);
    }
    return [...map.entries()];
  }, [results]);

  // أغلق عند النقر خارج المكوّن
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const t = lang === "en"
    ? {
        search: "Search universities…",
        custom: "Use",
        none: "No match — type to add your university",
        clear: "Clear",
      }
    : {
        search: "ابحث عن الجامعة…",
        custom: "استخدم",
        none: "لا توجد نتيجة — اكتب اسم جامعتك لإضافتها",
        clear: "مسح",
      };

  function pick(name: string) {
    onChange(name);
    setOpen(false);
    setQuery("");
  }

  const showCustomRow =
    query.trim().length > 1 &&
    !results.some(
      (u) => display(u).toLowerCase() === query.trim().toLowerCase()
    );

  return (
    <div className="relative" ref={wrapRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(fieldBase, "flex items-center justify-between text-start")}
      >
        <span className={cn(!value && "text-ink-muted")}>
          {displayValue || placeholder || t.search}
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-ink-muted transition-transform",
            open && "rotate-180"
          )}
        />
      </button>

      {open && (
        <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-2xl border border-border bg-surface shadow-lift">
          {/* حقل البحث */}
          <div className="border-b border-border p-2">
            <div className="flex items-center gap-2 rounded-xl bg-sand-50 px-3">
              <Search className="h-4 w-4 shrink-0 text-ink-muted" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.search}
                className="h-10 w-full bg-transparent text-sm font-medium text-ink outline-none placeholder:text-ink-muted"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="text-ink-muted hover:text-ink"
                  aria-label={t.clear}
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* النتائج */}
          <div className="max-h-64 overflow-y-auto py-1">
            {grouped.map(([group, items]) => (
              <div key={group}>
                <div className="px-3 pb-1 pt-2 text-[11px] font-extrabold uppercase tracking-wide text-ink-muted">
                  {lang === "en"
                    ? universityGroupLabels[group as University["group"]].en
                    : universityGroupLabels[group as University["group"]].ar}
                </div>
                {items.map((u) => {
                  const name = display(u);
                  const selected = name === value;
                  return (
                    <button
                      key={u.en}
                      type="button"
                      onClick={() => pick(name)}
                      className={cn(
                        "flex w-full items-center justify-between gap-2 px-3 py-2 text-start text-sm transition-colors hover:bg-sand-50",
                        selected && "bg-brand-50"
                      )}
                    >
                      <span className="min-w-0 truncate font-medium text-ink">
                        {name}
                      </span>
                      {selected && (
                        <Check className="h-4 w-4 shrink-0 text-brand-600" />
                      )}
                    </button>
                  );
                })}
              </div>
            ))}

            {/* صف الإدخال اليدوي */}
            {showCustomRow && (
              <button
                type="button"
                onClick={() => pick(query.trim())}
                className="mt-1 flex w-full items-center gap-2 border-t border-border px-3 py-2.5 text-start text-sm font-bold text-brand-700 hover:bg-brand-50"
              >
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-100 text-xs">
                  +
                </span>
                {t.custom} «{query.trim()}»
              </button>
            )}

            {results.length === 0 && !showCustomRow && (
              <p className="px-3 py-6 text-center text-sm text-ink-muted">
                {t.none}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
