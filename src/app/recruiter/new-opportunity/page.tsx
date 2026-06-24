"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Info,
  ShieldCheck,
  CheckCircle2,
  ArrowLeft,
  Send,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Field, Input, Textarea, Select } from "@/components/ui/Field";
import {
  opportunityTypeLabels,
  sectorLabels,
  workModeLabels,
  degreeLevelLabels,
} from "@/lib/labels";
import type {
  OpportunityType,
  Sector,
  WorkMode,
  DegreeLevel,
} from "@/lib/types";

export default function NewOpportunityPage() {
  const [submitted, setSubmitted] = useState(false);
  const [agreed, setAgreed] = useState(false);

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl">
        <Card className="p-8 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-success/15 text-success">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold text-ink">
            تم إرسال الفرصة للمراجعة
          </h1>
          <p className="mt-2 leading-relaxed text-ink-soft">
            سيراجع فريق سعي الفرصة للتأكد من اكتمالها ومصداقية مصدرها قبل نشرها.
            ستظهر حالتها في لوحة التوظيف، وستصلك تنبيهات بأي تحديث.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/recruiter" variant="primary">
              العودة إلى اللوحة
            </ButtonLink>
            <Button variant="outline" onClick={() => setSubmitted(false)}>
              نشر فرصة أخرى
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          href="/recruiter"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-muted hover:text-brand-700"
        >
          <ArrowLeft className="h-4 w-4 rotate-180" />
          العودة إلى اللوحة
        </Link>
        <h1 className="mt-3 text-2xl font-extrabold text-ink sm:text-3xl">
          نشر فرصة جديدة
        </h1>
        <p className="mt-1.5 text-sm text-ink-soft">
          املأ التفاصيل بدقة. كلما كانت المعلومات أوضح، تحسّنت مطابقة الفرصة
          بالمرشحين المناسبين وأُعتمدت أسرع.
        </p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="space-y-6"
      >
        {/* المعلومات الأساسية */}
        <FormSection
          step={1}
          title="المعلومات الأساسية"
          desc="عنوان الفرصة ونوعها وقطاعها."
        >
          <Field label="عنوان الفرصة" required>
            <Input
              required
              placeholder="مثال: تدريب تعاوني — هندسة كيميائية"
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="نوع الفرصة" required>
              <Select required defaultValue="">
                <option value="" disabled>
                  اختر النوع
                </option>
                {(Object.keys(opportunityTypeLabels) as OpportunityType[]).map(
                  (t) => (
                    <option key={t} value={t}>
                      {opportunityTypeLabels[t]}
                    </option>
                  )
                )}
              </Select>
            </Field>
            <Field label="القطاع" required>
              <Select required defaultValue="">
                <option value="" disabled>
                  اختر القطاع
                </option>
                {(Object.keys(sectorLabels) as Sector[]).map((s) => (
                  <option key={s} value={s}>
                    {sectorLabels[s]}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="المدينة" required>
              <Input required placeholder="مثال: الرياض" />
            </Field>
            <Field label="نمط العمل" required>
              <Select required defaultValue="onsite">
                {(Object.keys(workModeLabels) as WorkMode[]).map((w) => (
                  <option key={w} value={w}>
                    {workModeLabels[w]}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
        </FormSection>

        {/* الوصف والمتطلبات */}
        <FormSection
          step={2}
          title="الوصف والمتطلبات"
          desc="اشرح المهام والمتطلبات بوضوح."
        >
          <Field label="نبذة مختصرة" required hint="جملة أو جملتان تظهران في البطاقة.">
            <Textarea
              required
              placeholder="وصف موجز للفرصة يظهر في نتائج البحث…"
            />
          </Field>
          <Field label="الوصف التفصيلي" required>
            <Textarea
              required
              className="min-h-32"
              placeholder="تفاصيل الفرصة، الفريق، طبيعة العمل…"
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="المهام والمسؤوليات" hint="كل مهمة في سطر">
              <Textarea placeholder="- مهمة 1&#10;- مهمة 2" />
            </Field>
            <Field label="المتطلبات" hint="كل متطلب في سطر">
              <Textarea placeholder="- متطلب 1&#10;- متطلب 2" />
            </Field>
          </div>
        </FormSection>

        {/* معايير المطابقة */}
        <FormSection
          step={3}
          title="معايير المطابقة"
          desc="تُستخدم لمطابقة الفرصة بالمرشحين الأنسب."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="التخصصات المقبولة" hint="افصل بينها بفاصلة">
              <Input placeholder="الهندسة الكيميائية، الميكانيكية" />
            </Field>
            <Field label="أدنى معدل تراكمي">
              <Input type="number" step="0.1" placeholder="3.5" />
            </Field>
            <Field label="أدنى مستوى دراسي" required>
              <Select required defaultValue="bachelor">
                {(Object.keys(degreeLevelLabels) as DegreeLevel[]).map((d) => (
                  <option key={d} value={d}>
                    {degreeLevelLabels[d]}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="سنوات الخبرة المطلوبة">
              <Input type="number" min="0" placeholder="0 = لا تتطلب خبرة" />
            </Field>
            <Field label="المهارات المطلوبة" hint="افصل بينها بفاصلة">
              <Input placeholder="تحليل البيانات، السلامة الصناعية" />
            </Field>
            <Field label="الموعد النهائي للتقديم" required>
              <Input type="date" required />
            </Field>
          </div>
        </FormSection>

        {/* المصدر والتقديم */}
        <FormSection
          step={4}
          title="المصدر والتقديم"
          desc="رابط رسمي موثوق يرفع فرص الاعتماد السريع."
        >
          <Field
            label="رابط المصدر الرسمي للتقديم"
            required
            hint="يجب أن يكون رابطًا رسميًا للجهة — لا روابط وسيطة."
          >
            <Input
              required
              type="url"
              dir="ltr"
              placeholder="https://careers.example.sa/job/123"
            />
          </Field>
          <Field label="طريقة التقديم">
            <Textarea placeholder="مثال: التقديم عبر البوابة الرسمية ثم رفع المستندات…" />
          </Field>

          <div className="flex items-start gap-2.5 rounded-xl bg-brand-50 p-3.5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
            <p className="text-xs leading-relaxed text-brand-800/90">
              لا تضف شارة «موثّق» يدويًا. توثيق الفرص يتم من قبل فريق سعي بعد
              التحقق من المصدر الرسمي فقط.
            </p>
          </div>
        </FormSection>

        {/* الإقرار */}
        <Card className="p-6">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 rounded border-border accent-brand-600"
            />
            <span className="text-sm leading-relaxed text-ink-soft">
              أقرّ بأن هذه الفرصة حقيقية وصادرة عن جهة مخوّلة، وأن جميع المعلومات
              صحيحة، وأن التقديم يتم عبر القناة الرسمية المذكورة. أتحمّل مسؤولية
              دقّة البيانات.
            </span>
          </label>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button type="submit" variant="primary" size="lg" disabled={!agreed}>
              <Send className="h-4 w-4 -scale-x-100" />
              إرسال للمراجعة
            </Button>
            <ButtonLink href="/recruiter" variant="ghost">
              حفظ كمسودة
            </ButtonLink>
          </div>
        </Card>
      </form>

      <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-sand-50 p-4">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-ink-muted" />
        <p className="text-xs leading-relaxed text-ink-muted">
          بعد الإرسال، تمر الفرصة بمراجعة بشرية للتأكد من مصداقيتها واكتمالها قبل
          ظهورها للباحثين. متوسط وقت المراجعة 1–2 يوم عمل.
        </p>
      </div>
    </div>
  );
}

function FormSection({
  step,
  title,
  desc,
  children,
}: {
  step: number;
  title: string;
  desc: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="p-6">
      <div className="mb-5 flex items-start gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-700 text-sm font-extrabold text-white">
          {step}
        </span>
        <div>
          <h2 className="text-lg font-extrabold text-ink">{title}</h2>
          <p className="text-sm text-ink-muted">{desc}</p>
        </div>
      </div>
      <div className="space-y-4">{children}</div>
    </Card>
  );
}
