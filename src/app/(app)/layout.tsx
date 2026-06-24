import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/AppShell";

/**
 * تخطيط مشترك لكل صفحات الباحث عن فرصة.
 * يوفّر الشريط الجانبي + الترويسة + التنقّل السفلي للجوال.
 */
export default function AppGroupLayout({ children }: { children: ReactNode }) {
  return <AppShell>{children}</AppShell>;
}
