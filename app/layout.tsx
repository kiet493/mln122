import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MainLayout } from "@/components/layout/main-layout";
import { ToastProvider } from "@/components/common/toast";
import { OnboardingModal } from "@/components/common/onboarding-modal";
import { ServiceWorkerRegistration } from "@/components/service-worker-registration";

export const metadata: Metadata = {
  title: "MarxLens · MLN122 Study Companion",
  description:
    "Nền tảng hỗ trợ học Kinh tế Chính trị Mác - Lênin (MLN122) với phân tích AI.",
  metadataBase: new URL("https://marxlens.app"),
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "MarxLens",
  },
};

export const viewport: Viewport = {
  themeColor: "#6366f1",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <ToastProvider>
          <ServiceWorkerRegistration />
          <MainLayout>{children}</MainLayout>
          <OnboardingModal />
        </ToastProvider>
      </body>
    </html>
  );
}
