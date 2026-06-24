"use client";

/**
 * مخزن الملف الشخصي على جهة العميل (Client-side Profile Store).
 *
 * يتيح **تعديل الملف وتجربة رفع السيرة محليًا دون نشر** — كل التعديلات
 * تُحفظ في localStorage في المتصفّح فقط، وتنعكس فورًا على محرّك المطابقة
 * في لوحة التحكّم وصفحات الفرص.
 *
 * خصوصية: لا تُرفع السيرة الذاتية إلى أي خادم — نحفظ بياناتها الوصفية فقط
 * (اسم الملف وحجمه ونوعه) محليًا. في الإنتاج تُستبدل هذه الطبقة بمصادقة
 * المستخدم + قاعدة بيانات + تخزين آمن للملفات.
 */

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { CandidateProfile, CVFile } from "@/lib/types";
import { sampleCandidate } from "@/data/profile";

const STORAGE_KEY = "saee:profile:v1";

interface ProfileContextValue {
  profile: CandidateProfile;
  /** هل تمّت قراءة المخزن المحلي بعد؟ (لتفادي عدم تطابق الـ hydration) */
  hydrated: boolean;
  updateProfile: (patch: Partial<CandidateProfile>) => void;
  setCv: (cv: CVFile) => void;
  removeCv: () => void;
  reset: () => void;
}

const ProfileContext = createContext<ProfileContextValue | null>(null);

function loadStored(): CandidateProfile | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CandidateProfile>;
    // دمج فوق العيّنة لتحمّل أي حقول مستجدّة في النموذج
    return { ...sampleCandidate, ...parsed };
  } catch {
    return null;
  }
}

export function ProfileProvider({ children }: { children: ReactNode }) {
  // أول رسم (خادم + عميل) يستخدم العيّنة لضمان تطابق الـ hydration
  const [profile, setProfile] = useState<CandidateProfile>(sampleCandidate);
  const [hydrated, setHydrated] = useState(false);

  // بعد التركيب: اقرأ ما حُفظ محليًا
  useEffect(() => {
    const stored = loadStored();
    if (stored) setProfile(stored);
    setHydrated(true);
  }, []);

  // احفظ أي تغيير محليًا (بعد الـ hydration فقط)
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      /* تجاهل امتلاء/حظر التخزين */
    }
  }, [profile, hydrated]);

  const value: ProfileContextValue = {
    profile,
    hydrated,
    updateProfile: (patch) => setProfile((p) => ({ ...p, ...patch })),
    setCv: (cv) => setProfile((p) => ({ ...p, cv })),
    removeCv: () => setProfile((p) => ({ ...p, cv: undefined })),
    reset: () => {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        /* تجاهل */
      }
      setProfile(sampleCandidate);
    },
  };

  return (
    <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>
  );
}

/** الوصول إلى الملف الشخصي الحيّ + إجراءات تعديله */
export function useProfile(): ProfileContextValue {
  const ctx = useContext(ProfileContext);
  if (!ctx) {
    throw new Error("useProfile يجب أن يُستخدم داخل <ProfileProvider>");
  }
  return ctx;
}
