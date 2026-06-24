import type { ReactNode } from "react";
import { SidebarNavigation } from "./SidebarNavigation";
import { MobileBottomNav } from "./MobileBottomNav";
import { PremiumHeader } from "./PremiumHeader";
import { ProfileProvider } from "@/lib/profile-store";

/**
 * هيكل صفحات التطبيق (الباحث عن فرصة):
 * شريط جانبي (سطح المكتب) + ترويسة علوية + تنقّل سفلي (الجوال).
 */
export function AppShell({
  children,
  title,
}: {
  children: ReactNode;
  title?: string;
}) {
  return (
    <ProfileProvider>
      <div className="flex min-h-screen bg-background">
        <SidebarNavigation />
        <div className="flex min-w-0 flex-1 flex-col">
          <PremiumHeader title={title} />
          <main className="flex-1 px-4 pb-24 pt-6 sm:px-6 lg:px-8 lg:pb-10">
            <div className="mx-auto w-full max-w-6xl">{children}</div>
          </main>
          <MobileBottomNav />
        </div>
      </div>
    </ProfileProvider>
  );
}
