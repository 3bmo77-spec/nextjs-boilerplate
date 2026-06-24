"use client";

import { useEffect, useState } from "react";
import {
  User2,
  Bell,
  ShieldCheck,
  Globe,
  Trash2,
  LogOut,
  FileText,
  RotateCcw,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Field";
import { useProfile } from "@/lib/profile-store";
import { sampleCandidate } from "@/data/profile";

export default function SettingsPage() {
  const { profile: p, hydrated, updateProfile, removeCv, reset } = useProfile();
  const [name, setName] = useState(p.fullName);
  const [city, setCity] = useState(p.city);
  const [saved, setSaved] = useState(false);

  // أعِد تعبئة الحقول من المخزن المحلي بعد قراءته (hydration)
  useEffect(() => {
    if (hydrated) {
      setName(p.fullName);
      setCity(p.city);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated]);

  function saveAccount() {
    updateProfile({ fullName: name.trim() || p.fullName, city: city.trim() });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="الإعدادات"
        subtitle="تحكّم في حسابك وتفضيلاتك وخصوصية بياناتك."
      />

      {/* الحساب */}
      <SettingsSection
        icon={<User2 className="h-5 w-5" />}
        title="معلومات الحساب"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="الاسم الكامل">
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </Field>
          <Field label="البريد الإلكتروني">
            <Input type="email" defaultValue="reem@example.com" />
          </Field>
          <Field label="رقم الجوال">
            <Input defaultValue="+966 5XX XXX XXX" />
          </Field>
          <Field label="المدينة">
            <Input value={city} onChange={(e) => setCity(e.target.value)} />
          </Field>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <Button variant="primary" onClick={saveAccount}>
            حفظ التغييرات
          </Button>
          {saved && (
            <span className="text-sm font-bold text-success">تم الحفظ ✓</span>
          )}
        </div>
      </SettingsSection>

      {/* الإشعارات */}
      <SettingsSection icon={<Bell className="h-5 w-5" />} title="الإشعارات">
        <ToggleRow
          label="فرص جديدة مطابقة"
          desc="تنبيهات فور توفّر فرص مناسبة لملفك."
          defaultChecked
        />
        <ToggleRow
          label="قرب انتهاء المواعيد"
          desc="تذكير قبل إغلاق التقديم على الفرص المحفوظة."
          defaultChecked
        />
        <ToggleRow
          label="برامج الخريجين والتمهير"
          desc="إشعار عند فتح برامج جديدة تناسب مستواك."
          defaultChecked
        />
        <ToggleRow
          label="رسائل جهات التوظيف"
          desc="استقبال رسائل من الجهات المعتمدة."
        />
        <ToggleRow
          label="نشرة سعي الأسبوعية"
          desc="ملخص أسبوعي بأبرز الفرص."
        />
      </SettingsSection>

      {/* اللغة */}
      <SettingsSection icon={<Globe className="h-5 w-5" />} title="اللغة والعرض">
        <div className="flex flex-wrap gap-3">
          <LangOption label="العربية" sub="Arabic" active />
          <LangOption label="English" sub="الإنجليزية" />
        </div>
        <p className="mt-3 text-xs text-ink-muted">
          العربية هي اللغة الأساسية للمنصة. دعم الإنجليزية قيد التطوير.
        </p>
      </SettingsSection>

      {/* الخصوصية والبيانات */}
      <SettingsSection
        icon={<ShieldCheck className="h-5 w-5" />}
        title="الخصوصية والبيانات"
      >
        <div className="rounded-xl bg-brand-50 p-4">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
            <p className="text-sm leading-relaxed text-brand-800/90">
              سيرتك الذاتية وبياناتك لا تُعرض علنًا، وتُستخدم فقط لمطابقتك بالفرص
              وتحسين توصياتك. لا نشارك بياناتك مع أي جهة دون إذنك.
            </p>
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <DataRow
            icon={<FileText className="h-4 w-4" />}
            title="السيرة الذاتية المرفوعة"
            value={p.cv?.fileName ?? "لا يوجد"}
            actionLabel="حذف الملف"
            onAction={removeCv}
            disabled={!p.cv}
          />
          <ToggleRow
            label="السماح للجهات المعتمدة برؤية ملفي"
            desc="عند التفعيل، يمكن لجهات التوظيف المعتمدة فقط رؤية ملفك عند التقديم."
            defaultChecked
          />
          <ToggleRow
            label="استخدام بياناتي لتحسين التوصيات"
            desc="تحليل ملفك داخليًا لرفع دقة المطابقة."
            defaultChecked
          />
        </div>
      </SettingsSection>

      {/* بيانات العرض المحلية */}
      <SettingsSection
        icon={<RotateCcw className="h-5 w-5" />}
        title="بيانات العرض المحلية"
      >
        <p className="text-sm leading-relaxed text-ink-muted">
          كل تعديلاتك على الملف والسيرة محفوظة في متصفّحك فقط (دون نشر). يمكنك
          استعادة بيانات العرض الافتراضية في أي وقت للبدء من جديد.
        </p>
        <div className="mt-4">
          <Button
            variant="outline"
            onClick={() => {
              reset();
              setName(sampleCandidate.fullName);
              setCity(sampleCandidate.city);
            }}
          >
            <RotateCcw className="h-4 w-4" />
            استعادة بيانات العرض الافتراضية
          </Button>
        </div>
      </SettingsSection>

      {/* منطقة الخطر */}
      <Card className="border-danger/20 p-6">
        <h3 className="text-lg font-extrabold text-danger">منطقة حسّاسة</h3>
        <p className="mt-1 text-sm text-ink-muted">
          إجراءات لا يمكن التراجع عنها بسهولة.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button variant="outline">
            <LogOut className="h-4 w-4" />
            تسجيل الخروج
          </Button>
          <Button variant="danger">
            <Trash2 className="h-4 w-4" />
            حذف الحساب نهائيًا
          </Button>
        </div>
      </Card>
    </div>
  );
}

function SettingsSection({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="p-6">
      <div className="mb-5 flex items-center gap-2 text-ink">
        <span className="text-brand-600">{icon}</span>
        <h2 className="text-lg font-extrabold">{title}</h2>
      </div>
      {children}
    </Card>
  );
}

function ToggleRow({
  label,
  desc,
  defaultChecked,
}: {
  label: string;
  desc: string;
  defaultChecked?: boolean;
}) {
  const [on, setOn] = useState(!!defaultChecked);
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border py-3 last:border-0">
      <div className="min-w-0">
        <div className="text-sm font-bold text-ink">{label}</div>
        <p className="mt-0.5 text-xs text-ink-muted">{desc}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => setOn((v) => !v)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          on ? "bg-brand-600" : "bg-sand-200"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
            on ? "right-0.5" : "right-[1.375rem]"
          }`}
        />
      </button>
    </div>
  );
}

function LangOption({
  label,
  sub,
  active,
}: {
  label: string;
  sub: string;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      className={`flex flex-col items-start rounded-xl border px-4 py-3 text-right transition-colors ${
        active
          ? "border-brand-300 bg-brand-50"
          : "border-border bg-surface hover:bg-sand-50"
      }`}
    >
      <span className="text-sm font-extrabold text-ink">{label}</span>
      <span className="text-xs text-ink-muted">{sub}</span>
    </button>
  );
}

function DataRow({
  icon,
  title,
  value,
  actionLabel,
  onAction,
  disabled,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  actionLabel: string;
  onAction?: () => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-xl border border-border p-3.5">
      <div className="flex items-center gap-2.5">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-sand-100 text-ink-muted">
          {icon}
        </span>
        <div>
          <div className="text-sm font-bold text-ink">{title}</div>
          <div className="text-xs text-ink-muted">{value}</div>
        </div>
      </div>
      <Button
        variant="danger"
        size="sm"
        onClick={onAction}
        disabled={disabled}
      >
        {actionLabel}
      </Button>
    </div>
  );
}
