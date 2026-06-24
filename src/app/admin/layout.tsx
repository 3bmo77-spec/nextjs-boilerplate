"use client";

import type { ReactNode } from "react";
import { LayoutDashboard, ShieldCheck } from "lucide-react";
import { ConsoleShell, type ConsoleNavItem } from "@/components/layout/ConsoleShell";

const adminNav: ConsoleNavItem[] = [
  { href: "/admin", label: "نظرة عامة", icon: LayoutDashboard, exact: true },
  { href: "/admin/review", label: "مراجعة الفرص", icon: ShieldCheck },
];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <ConsoleShell
      nav={adminNav}
      roleLabel="لوحة الإشراف"
      roleBadge="مشرف المنصة"
      userName="فريق سعي"
    >
      {children}
    </ConsoleShell>
  );
}
