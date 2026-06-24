"use client";

/**
 * طبقة اللغة (عربي/إنجليزي) لكامل الموقع.
 * - تخزّن اللغة في localStorage (saee:locale:v1) وتعيد ضبط اتجاه الصفحة RTL/LTR.
 * - تتيح t(key) للنصوص الثابتة، و lang/dir/toggle لبقية المكوّنات.
 * SSR-safe: تبدأ بالعربية وتُحدّث بعد الترطيب لتفادي اختلاف الخادم/العميل.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { messages, type MessageKey } from "./messages";

export type Lang = "ar" | "en";
const STORAGE_KEY = "saee:locale:v1";

interface LocaleContextValue {
  lang: Lang;
  dir: "rtl" | "ltr";
  /** true بعد الترطيب — لتفادي وميض اللغة على الخادم */
  hydrated: boolean;
  setLang: (l: Lang) => void;
  toggle: () => void;
  /** ترجمة نص ثابت بالمفتاح */
  t: (key: MessageKey) => string;
  /** اختيار قيمة حسب اللغة الحالية */
  pick: <T>(ar: T, en: T) => T;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ar");
  const [hydrated, setHydrated] = useState(false);

  // حمّل اللغة المحفوظة بعد الترطيب
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (saved === "ar" || saved === "en") setLangState(saved);
    } catch {
      /* تجاهل */
    }
    setHydrated(true);
  }, []);

  // اضبط اتجاه ولغة الصفحة على عنصر <html>
  useEffect(() => {
    if (typeof document === "undefined") return;
    const el = document.documentElement;
    el.lang = lang;
    el.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* تجاهل */
    }
  }, []);

  const toggle = useCallback(() => {
    setLang(lang === "ar" ? "en" : "ar");
  }, [lang, setLang]);

  const t = useCallback(
    (key: MessageKey) => {
      const entry = messages[key];
      if (!entry) return key;
      return entry[lang] ?? entry.ar ?? key;
    },
    [lang]
  );

  const pick = useCallback(
    <T,>(ar: T, en: T): T => (lang === "ar" ? ar : en),
    [lang]
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      lang,
      dir: lang === "ar" ? "rtl" : "ltr",
      hydrated,
      setLang,
      toggle,
      t,
      pick,
    }),
    [lang, hydrated, setLang, toggle, t, pick]
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    // fallback آمن خارج المزوّد (مثل بعض مكوّنات الخادم المغلّفة)
    return {
      lang: "ar",
      dir: "rtl",
      hydrated: false,
      setLang: () => {},
      toggle: () => {},
      t: (k) => (messages[k]?.ar ?? k),
      pick: (ar) => ar,
    };
  }
  return ctx;
}

/** اختصار للترجمة فقط */
export function useT() {
  return useLocale().t;
}
