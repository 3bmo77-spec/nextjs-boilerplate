-- ===== سعي | Saee — مخطط قاعدة البيانات (Supabase / PostgreSQL) =====
--
-- شغّل هذا الملف مرة واحدة في محرّر SQL داخل مشروع Supabase
-- (Dashboard → SQL Editor → New query → الصق → Run).
--
-- نمط التخزين: لكل جدول أعمدة مفهرسة للاستعلام (id/fingerprint/moderation/...) ‎
-- بالإضافة إلى عمود jsonb يحمل الكائن الكامل (data) كما تعرّفه أنواع TypeScript.
-- هذا يُبقي الكود مرنًا دون ترحيلات لكل تغيير حقل.

-- ----------------------------------------------------------------------------
-- 1) طلبات النشر (المُجمّعة آليًا + ما طاله قرار مشرف)
-- ----------------------------------------------------------------------------
create table if not exists public.submissions (
  id          text primary key,
  fingerprint text unique,
  moderation  text not null default 'pending',
  ingested    boolean not null default false,
  updated_at  timestamptz not null default now(),
  data        jsonb not null
);

create index if not exists submissions_moderation_idx on public.submissions (moderation);
create index if not exists submissions_updated_at_idx  on public.submissions (updated_at desc);

-- ----------------------------------------------------------------------------
-- 2) الفرص المنشورة (الناتجة عن اعتماد المشرف — تظهر للباحثين)
-- ----------------------------------------------------------------------------
create table if not exists public.published_opportunities (
  id                   text primary key,
  source_submission_id text,
  moderation           text not null default 'approved',
  published_at         timestamptz not null default now(),
  data                 jsonb not null
);

create index if not exists published_published_at_idx on public.published_opportunities (published_at desc);
create index if not exists published_source_idx       on public.published_opportunities (source_submission_id);

-- ----------------------------------------------------------------------------
-- 3) أمان مستوى الصف (RLS)
-- ----------------------------------------------------------------------------
-- التطبيق يصل إلى هذين الجدولين عبر مفتاح service_role من الخادم فقط، وهو
-- يتجاوز RLS. نُفعّل RLS دون سياسات عامة كي يُحظر أي وصول من العميل (anon)
-- افتراضيًا — لا تُكتب بيانات الطلبات أو السير الذاتية إلى العميل إطلاقًا.
alter table public.submissions             enable row level security;
alter table public.published_opportunities enable row level security;

-- (اختياري) لو رغبت لاحقًا بعرض الفرص المنشورة للعميل مباشرةً من المتصفّح،
-- يمكنك السماح بالقراءة العامة لها فقط (وليس الطلبات):
-- create policy "published readable by anon"
--   on public.published_opportunities
--   for select using (true);
