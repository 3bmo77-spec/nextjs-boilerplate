import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LocaleProvider } from "@/lib/i18n/locale";
import { ProfileProvider } from "@/lib/profile-store";

export const metadata: Metadata = {
  title: {
    default: "سعي | Saee — فرص تستحق سعيك",
    template: "%s · سعي",
  },
  description:
    "منصة سعي للفرص المهنية في السعودية: تدريب تعاوني، تمهير، برامج خريجين، ووظائف حديثي التخرج. ارفع سيرتك ودع سعي يطابقك مع أنسب الفرص.",
  manifest: "/manifest.json",
  applicationName: "سعي",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "سعي | Saee — فرص تستحق سعيك",
    description:
      "منصة سعي للفرص المهنية في السعودية: تدريب تعاوني، تمهير، برامج خريجين، ووظائف حديثي التخرج.",
    type: "website",
    locale: "ar_SA",
    siteName: "سعي",
    images: [{ url: "/logo-full.png", alt: "سعي | Saee" }],
  },
  keywords: [
    "سعي",
    "وظائف",
    "تدريب تعاوني",
    "تمهير",
    "برامج خريجين",
    "حديثي التخرج",
    "السعودية",
  ],
};

export const viewport: Viewport = {
  themeColor: "#13503B",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <LocaleProvider>
          <ProfileProvider>{children}</ProfileProvider>
        </LocaleProvider>
      </body>
    </html>
  );
}
