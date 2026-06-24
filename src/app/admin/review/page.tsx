"use client";

import { useEffect, useState } from "react";
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Star,
  ExternalLink,
  Calendar,
  Building2,
  Inbox,
  RefreshCw,
  Bot,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Field";
import { EmptyState } from "@/components/states";
import { submissions as initialSubmissions, type Submission } from "@/data/submissions";
import { getOrganization } from "@/data/organizations";
import {
  opportunityTypeLabels,
  moderationLabels,
  verificationLabels,
} from "@/lib/labels";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";
import type { ModerationStatus } from "@/lib/types";

type Filter = "queue" | "all" | "approved" | "rejected";

const moderationStyles: Record<ModerationStatus, string> = {
  draft: "bg-sand-200 text-ink-muted",
  pending: "bg-info/10 text-info",
  approved: "bg-success/15 text-success",
  rejected: "bg-danger/10 text-danger",
  needs_changes: "bg-gold-100 text-gold-700",
};

export default function AdminReviewPage() {
  const [subs, setSubs] = useState<(Submission & { featured?: boolean })[]>(
    initialSubmissions
  );
  const [filter, setFilter] = useState<Filter>("queue");
  const [running, setRunning] = useState(false);
  const [lastRun, setLastRun] = useState<string | null>(null);

  function update(id: string, patch: Partial<Submission & { featured?: boolean }>) {
    setSubs((list) =>
      list.map((s) => (s.id === id ? { ...s, ...patch } : s))
    );
  }

  /**
   * يدمج الطلبات المخزّنة في قاعدة البيانات فوق القائمة الحالية:
   * المخزّن يَغلِب على البذرة الثابتة (لتبقى قرارات المشرف ظاهرة بعد التحديث)،
   * والعناصر الجديدة (المُجمّعة آليًا) تُضاف في المقدّمة.
   */
  function mergePersisted(items: Submission[]) {
    setSubs((list) => {
      const map = new Map(list.map((s) => [s.id, s] as const));
      const newOnes: (Submission & { featured?: boolean })[] = [];
      for (const it of items) {
        const prev = map.get(it.id);
        if (prev) map.set(it.id, { ...prev, ...it });
        else newOnes.push(it);
      }
      const existingInOrder = list.map((s) => map.get(s.id)!);
      return [...newOnes, ...existingInOrder];
    });
  }

  async function loadQueue() {
    try {
      const res = await fetch("/api/moderation", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { items: Submission[] };
      mergePersisted(data.items ?? []);
    } catch {
      /* تجاهل بصمت في العرض التطويري */
    }
  }

  /**
   * يسجّل قرار المشرف: تحديث متفائل فوري ثم حفظ دائم في قاعدة البيانات.
   * عند الاعتماد تُنشر الفرصة وتظهر للباحثين.
   */
  async function decide(
    sub: Submission & { featured?: boolean },
    patch: Partial<Submission & { featured?: boolean }>
  ) {
    update(sub.id, patch);
    const next = { ...sub, ...patch };
    try {
      await fetch("/api/moderation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          submission: sub,
          decision: {
            moderation: next.moderation,
            verification: next.verification,
            reviewerNote: next.reviewerNote,
            featured: next.featured,
          },
        }),
      });
    } catch {
      /* تجاهل في العرض التطويري */
    }
  }

  /** تشغيل التجميع اليومي يدويًا ثم تحديث الطابور */
  async function runIngestionNow() {
    setRunning(true);
    try {
      const res = await fetch("/api/ingest", { method: "POST", cache: "no-store" });
      const data = await res.json().catch(() => null);
      if (data?.report) {
        setLastRun(
          `أُضيفت ${data.report.newItems} فرصة جديدة، ${data.report.duplicates} مكرّرة، ${data.report.flaggedItems} عليها ملاحظات.`
        );
      }
      await loadQueue();
    } catch {
      setLastRun("تعذّر تشغيل التجميع — تحقّق من الخادم.");
    } finally {
      setRunning(false);
    }
  }

  // عند فتح اللوحة: اجلب ما سبق تجميعه
  useEffect(() => {
    loadQueue();
  }, []);

  const visible = subs.filter((s) => {
    if (filter === "queue")
      return s.moderation === "pending" || s.moderation === "needs_changes";
    if (filter === "approved") return s.moderation === "approved";
    if (filter === "rejected") return s.moderation === "rejected";
    return true;
  });

  const filters: { key: Filter; label: string; count: number }[] = [
    {
      key: "queue",
      label: "طابور المراجعة",
      count: subs.filter(
        (s) => s.moderation === "pending" || s.moderation === "needs_changes"
      ).length,
    },
    {
      key: "approved",
      label: "معتمدة",
      count: subs.filter((s) => s.moderation === "approved").length,
    },
    {
      key: "rejected",
      label: "مرفوضة",
      count: subs.filter((s) => s.moderation === "rejected").length,
    },
    { key: "all", label: "الكل", count: subs.length },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-brand-700">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-sm font-extrabold">الإشراف على المحتوى</span>
          </div>
          <h1 className="mt-1 text-2xl font-extrabold text-ink sm:text-3xl">
            مراجعة الفرص
          </h1>
          <p className="mt-1.5 text-sm text-ink-soft">
            راجع كل فرصة، تحقّق من المصدر الرسمي، ثم اعتمدها أو اطلب تعديلًا أو
            ارفضها. الفرص المُجمّعة آليًا تدخل بحالة «قيد المراجعة» ولا تُنشر
            قبل اعتمادك.
          </p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <Button
            variant="primary"
            size="sm"
            onClick={runIngestionNow}
            disabled={running}
          >
            <RefreshCw className={cn("h-4 w-4", running && "animate-spin")} />
            {running ? "جارٍ التجميع…" : "تشغيل التجميع الآن"}
          </Button>
          {lastRun && (
            <span className="text-xs text-ink-muted">{lastRun}</span>
          )}
        </div>
      </div>

      {/* تبويبات التصفية */}
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors",
              filter === f.key
                ? "bg-brand-700 text-white"
                : "bg-surface text-ink-soft ring-1 ring-border hover:bg-sand-50"
            )}
          >
            {f.label}
            <span
              className={cn(
                "grid h-5 min-w-5 place-items-center rounded-full px-1 text-xs tabular-nums",
                filter === f.key
                  ? "bg-white/20"
                  : "bg-sand-100 text-ink-muted"
              )}
            >
              {f.count}
            </span>
          </button>
        ))}
      </div>

      {/* القائمة */}
      {visible.length === 0 ? (
        <EmptyState
          icon={<Inbox className="h-8 w-8" />}
          title="لا يوجد عناصر في هذه القائمة"
          description="طابور المراجعة فارغ حاليًا — عمل رائع!"
        />
      ) : (
        <div className="space-y-4">
          {visible.map((s) => (
            <ReviewCard key={s.id} sub={s} onDecide={decide} />
          ))}
        </div>
      )}
    </div>
  );
}

function ReviewCard({
  sub,
  onDecide,
}: {
  sub: Submission & { featured?: boolean };
  onDecide: (
    sub: Submission & { featured?: boolean },
    patch: Partial<Submission & { featured?: boolean }>
  ) => void;
}) {
  const org = getOrganization(sub.organizationId);
  const [note, setNote] = useState(sub.reviewerNote ?? "");
  const decided =
    sub.moderation === "approved" || sub.moderation === "rejected";

  return (
    <Card className="p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-extrabold text-ink">{sub.title}</h3>
            <span
              className={cn(
                "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold",
                moderationStyles[sub.moderation]
              )}
            >
              {moderationLabels[sub.moderation]}
            </span>
            {sub.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-gold-100 px-2.5 py-1 text-xs font-bold text-gold-700">
                <Star className="h-3.5 w-3.5 fill-gold-500 text-gold-500" />
                مميّزة
              </span>
            )}
            {sub.ingested && (
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-bold text-brand-700 ring-1 ring-brand-200">
                <Bot className="h-3.5 w-3.5" />
                {sub.sourceName ?? "تجميع آلي"}
              </span>
            )}
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            {sub.summary}
          </p>
        </div>
      </div>

      {/* بيانات وصفية */}
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-muted">
        <Tag>{opportunityTypeLabels[sub.type]}</Tag>
        <span className="inline-flex items-center gap-1">
          <Building2 className="h-3.5 w-3.5" />
          {org?.name ?? sub.orgName ?? "جهة غير مُسجّلة"}
        </span>
        <span>المدينة: {sub.city}</span>
        <span className="inline-flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5" />
          آخر موعد: {formatDate(sub.deadline)}
        </span>
        <span>المُرسِل: {sub.submittedBy}</span>
        <span>التحقّق: {verificationLabels[sub.verification]}</span>
      </div>

      {/* رابط المصدر — أهم نقطة تحقّق */}
      <div className="mt-3">
        {sub.sourceUrl ? (
          <a
            href={sub.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-2 text-sm font-bold text-brand-700 hover:bg-brand-100"
          >
            <ExternalLink className="h-4 w-4" />
            فتح رابط المصدر الرسمي للتحقّق
          </a>
        ) : (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-danger/10 px-3 py-2 text-sm font-bold text-danger">
            <AlertTriangle className="h-4 w-4" />
            لا يوجد رابط مصدر رسمي — يُنصح بالرفض
          </span>
        )}
      </div>

      {/* ملاحظات الفحص الآلي */}
      {sub.autoFlags.length > 0 && (
        <div className="mt-3 rounded-xl border border-gold-200 bg-gold-50 p-3">
          <div className="flex items-center gap-1.5 text-gold-700">
            <AlertTriangle className="h-4 w-4" />
            <span className="text-xs font-extrabold">
              ملاحظات فحص آلي ({sub.autoFlags.length})
            </span>
          </div>
          <ul className="mt-2 space-y-1">
            {sub.autoFlags.map((f) => (
              <li
                key={f}
                className="flex items-start gap-2 text-xs text-ink-soft"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-500" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* ملاحظة المراجعة */}
      <div className="mt-4">
        <label className="mb-1.5 block text-sm font-bold text-ink-soft">
          ملاحظة المراجعة {sub.moderation === "needs_changes" && "(تُرسل لجهة التوظيف)"}
        </label>
        <Textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="اكتب سبب القرار أو التعديلات المطلوبة…"
          className="min-h-20"
        />
      </div>

      {/* أزرار القرار */}
      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-4">
        <Button
          variant="primary"
          size="sm"
          onClick={() =>
            onDecide(sub, {
              moderation: "approved",
              verification: "verified_source",
              reviewerNote: note || "معتمد.",
            })
          }
        >
          <CheckCircle2 className="h-4 w-4" />
          اعتماد ونشر
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() =>
            onDecide(sub, {
              moderation: "needs_changes",
              reviewerNote: note || "يحتاج تعديلات.",
            })
          }
        >
          <AlertTriangle className="h-4 w-4" />
          طلب تعديل
        </Button>
        <Button
          variant="danger"
          size="sm"
          onClick={() =>
            onDecide(sub, {
              moderation: "rejected",
              reviewerNote: note || "مرفوض.",
            })
          }
        >
          <XCircle className="h-4 w-4" />
          رفض
        </Button>

        {/* تمييز الفرصة — متاح بعد الاعتماد */}
        <button
          onClick={() => onDecide(sub, { featured: !sub.featured })}
          disabled={sub.moderation !== "approved"}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-bold transition-colors disabled:opacity-40",
            sub.featured
              ? "bg-gold-100 text-gold-700"
              : "text-ink-soft hover:bg-sand-100"
          )}
          title={
            sub.moderation !== "approved"
              ? "يجب اعتماد الفرصة أولًا"
              : undefined
          }
        >
          <Star
            className={cn(
              "h-4 w-4",
              sub.featured && "fill-gold-500 text-gold-500"
            )}
          />
          {sub.featured ? "مميّزة" : "تمييز"}
        </button>
      </div>

      {decided && (
        <p className="mt-3 text-xs text-ink-muted">
          القرار محفوظ في قاعدة البيانات. عند الاعتماد تظهر الفرصة للباحثين فورًا
          في صفحات الاستكشاف ولوحة التحكّم.
        </p>
      )}
    </Card>
  );
}
