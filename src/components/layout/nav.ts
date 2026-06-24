import {
  LayoutDashboard,
  Briefcase,
  Bookmark,
  Sparkles,
  User,
  Building2,
  FileText,
  ListChecks,
  Settings,
  type LucideIcon,
} from "lucide-react";
import type { MessageKey } from "@/lib/i18n/messages";

export interface NavItem {
  href: string;
  /** التسمية العربية الافتراضية (احتياطي) */
  label: string;
  /** مفتاح الترجمة لعرض اللغة الحالية */
  labelKey: MessageKey;
  icon: LucideIcon;
}

/** التنقّل الكامل للباحث عن فرصة (الشريط الجانبي) */
export const seekerNav: NavItem[] = [
  { href: "/dashboard", label: "الرئيسية", labelKey: "nav.home", icon: LayoutDashboard },
  { href: "/opportunities", label: "الفرص", labelKey: "nav.opportunities", icon: Briefcase },
  { href: "/organizations", label: "الجهات", labelKey: "nav.organizations", icon: Building2 },
  { href: "/saved", label: "المحفوظة", labelKey: "nav.saved", icon: Bookmark },
  { href: "/applications", label: "تقديماتي", labelKey: "nav.applications", icon: ListChecks },
  { href: "/cv", label: "سيرتي الذاتية", labelKey: "nav.cv", icon: FileText },
  { href: "/assistant", label: "مساعد سعي", labelKey: "nav.assistant", icon: Sparkles },
  { href: "/profile", label: "ملفي", labelKey: "nav.profile", icon: User },
  { href: "/settings", label: "الإعدادات", labelKey: "nav.settings", icon: Settings },
];

/** التنقّل السفلي للجوال (5 عناصر) */
export const mobileNav: NavItem[] = [
  { href: "/dashboard", label: "الرئيسية", labelKey: "nav.home", icon: LayoutDashboard },
  { href: "/opportunities", label: "الفرص", labelKey: "nav.opportunities", icon: Briefcase },
  { href: "/saved", label: "المحفوظة", labelKey: "nav.saved", icon: Bookmark },
  { href: "/assistant", label: "مساعد سعي", labelKey: "nav.assistant", icon: Sparkles },
  { href: "/profile", label: "حسابي", labelKey: "nav.account", icon: User },
];
