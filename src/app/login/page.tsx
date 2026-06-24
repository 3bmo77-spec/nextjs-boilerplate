"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Mail, Lock, ArrowLeft } from "lucide-react";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Field, Input } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";

/**
 * تسجيل الدخول (MVP) — لا توجد مصادقة حقيقية بعد.
 * البنية جاهزة للربط بـ Supabase Auth / NextAuth لاحقًا.
 */
export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    // محاكاة طلب تسجيل الدخول
    setTimeout(() => router.push("/dashboard"), 700);
  }

  return (
    <AuthLayout
      title="مرحبًا بعودتك"
      subtitle="سجّل دخولك لمتابعة فرصك المطابقة."
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="البريد الإلكتروني" required>
          <div className="relative">
            <Mail className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <Input
              type="email"
              required
              placeholder="name@example.com"
              className="pr-10"
              defaultValue="reem@example.com"
            />
          </div>
        </Field>

        <Field label="كلمة المرور" required>
          <div className="relative">
            <Lock className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
            <Input
              type="password"
              required
              placeholder="••••••••"
              className="pr-10"
              defaultValue="password"
            />
          </div>
        </Field>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-ink-soft">
            <input type="checkbox" className="h-4 w-4 accent-brand-600" />
            تذكّرني
          </label>
          <Link
            href="/login"
            className="text-sm font-bold text-brand-700 hover:text-brand-800"
          >
            نسيت كلمة المرور؟
          </Link>
        </div>

        <Button type="submit" fullWidth size="lg" disabled={loading}>
          {loading ? "جارٍ الدخول…" : "تسجيل الدخول"}
          {!loading && <ArrowLeft className="h-5 w-5" />}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-soft">
        ليس لديك حساب؟{" "}
        <Link
          href="/signup"
          className="font-extrabold text-brand-700 hover:text-brand-800"
        >
          أنشئ حسابًا جديدًا
        </Link>
      </p>
    </AuthLayout>
  );
}
