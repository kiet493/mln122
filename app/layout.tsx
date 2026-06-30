import type { Metadata } from "next";
import "./globals.css";
import { MainLayout } from "@/components/layout/main-layout";
import { ToastProvider } from "@/components/common/toast";

export const metadata: Metadata = {
  title: "MarxLens · MLN122 Study Companion",
  description:
    "Nền tảng hỗ trợ học Kinh tế Chính trị Mác - Lênin (MLN122) với phân tích AI từ Google Gemini.",
  metadataBase: new URL("https://marxlens.app"),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className="min-h-screen bg-background font-sans">
        <ToastProvider>
          <MainLayout>{children}</MainLayout>
        </ToastProvider>
      </body>
    </html>
  );
}
