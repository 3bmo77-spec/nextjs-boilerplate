# خط التجميع اليومي للفرص (Ingestion Pipeline)

يجلب وظائف حقيقية من مصادر **قانونية** بواجهات عامة، ويُمرّرها عبر مراجعة
بشرية قبل النشر. لا يُنشر أي عنصر ولا يُوسم «موثّق» تلقائيًا.

## التدفّق

```
مصادر ATS (Greenhouse / Lever)
  → fetch        sources/*.ts      جلب JSON عام
  → filter       normalize.ts      تصفية مكانية (السعودية/عن بُعد) اختيارية
  → normalize    normalize.ts      تحويل إلى Submission (pending / under_review)
  → autoFlags    autoflags.ts      فحوص آلية (رابط مباشر؟ احتيال؟ خبرة؟…)
  → dedupe       dedupe.ts         بصمة org|title|applyUrl لمنع التكرار
  → store        store.ts          مخزن .data (يُستبدل بقاعدة بيانات)
  → /admin/review                  اعتماد بشري → نشر
```

## المصادر

تُضاف في [`config.ts`](./config.ts). كل مصدر: نوعه (`greenhouse`/`lever`)،
رمزه (board token)، الجهة، تصفية مكانية اختيارية. كثير من جهات التوظيف
الإقليمية تستخدم Greenhouse/Lever — أضِف الـ token فقط.

> تنبيه قانوني: لا نكشط LinkedIn أو أي موقع يمنع ذلك في شروطه. نكتفي
> بالواجهات العامة المتاحة رسميًا.

## التشغيل

- **يدويًا (للاختبار):** `POST /api/ingest` — أو زر «تشغيل التجميع الآن» في
  `/admin/review`.
- **تلقائيًا يوميًا:** Vercel Cron في [`vercel.json`](../../../vercel.json)
  ينادي `/api/ingest` الساعة 6 صباحًا UTC.
- **الحماية:** اضبط `CRON_SECRET` (انظر `.env.example`). يرسله Vercel Cron
  تلقائيًا عبر `Authorization: Bearer`. بدونه النقطة مفتوحة للتطوير فقط.

## الضمانات

- كل عنصر يدخل بحالة `pending` + `under_review` — لا نشر بلا اعتماد بشري.
- رابط التقديم هو **deep link مباشر** للإعلان (`applyUrl`)، لا الصفحة الرئيسية.
- منع تكرار بين التشغيلات اليومية عبر البصمة.
- حدّ أقصى لكل مصدر في التشغيلة (`DEFAULT_MAX_PER_SOURCE` في `run.ts`) لإبقاء
  طابور المراجعة قابلًا للإدارة.
