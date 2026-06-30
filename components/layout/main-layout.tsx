import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AuthBootstrap } from "@/components/layout/auth-bootstrap";
import { AdminProvider } from "@/components/layout/admin-context";

export function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminProvider>
      <div className="flex min-h-screen flex-col gradient-radial bg-medieval-pattern">
        <AuthBootstrap />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </div>
    </AdminProvider>
  );
}
