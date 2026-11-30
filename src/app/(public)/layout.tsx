import { AdminSidebarPanel } from "@/components/public/admin-sidebar-panel";
import { MobileBottomNav } from "@/components/public/mobile-bottom-nav";
import { SiteFooter } from "@/components/public/site-footer";
import { SiteHeader } from "@/components/public/site-header";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      <SiteHeader />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-5 sm:py-8">
        {children}
      </main>
      <SiteFooter />
      <MobileBottomNav />
      <AdminSidebarPanel />
    </div>
  );
}
