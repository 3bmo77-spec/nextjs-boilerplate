"use client";

import type { ReactNode } from "react";
import { LayoutDashboard, PlusCircle } from "lucide-react";
import { ConsoleShell, type ConsoleNavItem } from "@/components/layout/ConsoleShell";
import { sampleRecruiter } from "@/data/profile";

const recruiterNav: ConsoleNavItem[] = [
  { href: "/recruiter", label: "لوحة التوظيف", icon: LayoutDashboard, exact: true },
  { href: "/recruiter/new-opportunity", label: "نشر فرصة جديدة", icon: PlusCircle },
];

export default function RecruiterLayout({ children }: { children: ReactNode }) {
  return (
    <ConsoleShell
      nav={recruiterNav}
      roleLabel="لوحة جهة التوظيف"
      roleBadge="جهة توظيف"
      userName={sampleRecruiter.fullName}
    >
      {children}
    </ConsoleShell>
  );
}
