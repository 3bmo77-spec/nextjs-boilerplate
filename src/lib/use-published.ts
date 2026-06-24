"use client";

import { useEffect, useState } from "react";
import type { Opportunity } from "@/lib/types";
import { publishedOpportunities } from "@/data/opportunities";

/**
 * يدمج الفرص المنشورة ديناميكيًا (الناتجة عن اعتماد المشرف، عبر /api/opportunities)
 * مع الفرص التجريبية الثابتة. الفرص الديناميكية أولًا (الأحدث)، ثم الثابتة دون تكرار.
 *
 * SSR-آمن: يبدأ بالثابتة فقط ثم يجلب الديناميكية في useEffect.
 */
export function usePublishedOpportunities(): {
  opportunities: Opportunity[];
  loading: boolean;
} {
  const [dynamic, setDynamic] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    fetch("/api/opportunities")
      .then((r) => (r.ok ? r.json() : { items: [] }))
      .then((d: { items?: Opportunity[] }) => {
        if (alive) setDynamic(Array.isArray(d.items) ? d.items : []);
      })
      .catch(() => {
        /* البديل: الثابتة فقط */
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const dynamicIds = new Set(dynamic.map((o) => o.id));
  const opportunities = [
    ...dynamic,
    ...publishedOpportunities.filter((o) => !dynamicIds.has(o.id)),
  ];

  return { opportunities, loading };
}
