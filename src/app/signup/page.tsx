"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { User, Briefcase, Check, ArrowLeft } from "lucide-react";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Field, Input } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Role = "seeker" | "recruiter";

/**
 * إنشاء حساب مع اختيار الدور (باحث / جهة توظيف).
 * البنية جاهزة للربط بمزوّد مصادقة لاحقًا.
 */
export default function SignupPage() {
  const router = useRouter();
  const [role, setRole] = useState<Role>("seeker");
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setTimeout(
      () => router.push(role === "seeker" ? "/onboarding" : "/recruiter"),
      700
    );
  }

  return (
    <AuthLayout
      title="أنشئ حسابك في سعي"
      subtitle="ابدأ رحلتك نحو الفرصة المناسبة خلال دقائق."
    >
      {/* اختيار الدور */}
      <div className="mb-6 grid grid-cols-2 gap-3">
        <RoleCard
          active={role === "seeker"}
          onClick={() => setRole("seeker")}
          icon={<User className="h-5 w-5" />}
          title="باحث عن فرصة"
          desc="طالب / حديث تخرج"
        />
        <RoleCard
          active={role === "recruiter"}
          onClick={() => setRole("recruiter")}
          icon={<Briefcase className="h-5 w-5" />}
          title="جهة توظيف"
          desc="مسؤول توظيف"
        />
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="الاسم الكامل" required>
          <Input required placeholder="مثال: ريم العتيبي" />
        </Field>
        <Field label="البريد الإلكتروني" required>
          <Input type="email" required placeholder="name@example.com" />
        </Field>
        <Field label="كلمة المرور" required hint="٨ أحرف على الأقل">
          <Input type="password" required placeholder="••••••••" minLength={8} />
        </Field>

        <label className="flex items-start gap-2 text-sm text-ink-soft">
          <input type="checkbox" required className="mt-0.5 h-4 w-4 accent-brand-600" />
          <span>
            أوافق على{" "}
            <Link href="/settings" className="font-bold text-brand-700">
              الشروط
            </Link>{" "}
            و
            <Link href="/settings" className="font-bold text-brand-700">
              سياسة الخصوصية
            </Link>
            .
          </span>
        </label>

        <Button type="submit" fullWidth size="lg" disabled={loading}>
          {loading ? "جارٍ الإنشاء…" : "إنشاء الحساب"}
          {!loading && <ArrowLeft className="h-5 w-5" />}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-ink-soft">
        لديك حساب بالفعل؟{" "}
        <Link
          href="/login"
          className="font-extrabold text-brand-700 hover:text-brand-800"
        >
          تسجيل الدخول
        </Link>
      </p>
    </AuthLayout>
  );
}

function RoleCard({
  active,
  onClick,
  icon,
  title,
  desc,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "relative flex flex-col items-start gap-2 rounded-2xl border-2 p-4 text-start transition-all",
        active
          ? "border-brand-500 bg-brand-50"
          : "border-border bg-surface hover:border-brand-200"
      )}
    >
      <span
        className={cn(
          "grid h-10 w-10 place-items-center rounded-xl",
          active ? "bg-brand-600 text-white" : "bg-sand-100 text-ink-soft"
        )}
      >
        {icon}
      </span>
      <span className="text-sm font-extrabold text-ink">{title}</span>
      <span className="text-xs text-ink-muted">{desc}</span>
      {active && (
        <span className="absolute left-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-brand-600 text-white">
          <Check className="h-3 w-3" />
        </span>
      )}
    </button>
  );
}
