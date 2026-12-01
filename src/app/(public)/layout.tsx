import { AdminSidebarPanel } from "@/components/public/admin-sidebar-panel";
import { ConsentBanner } from "@/components/public/consent-banner";
import { GradesSidebar } from "@/components/public/grades-sidebar";
import { MobileBottomNav } from "@/components/public/mobile-bottom-nav";
import { SiteFooter } from "@/components/public/site-footer";
import { SiteHeader } from "@/components/public/site-header";
import { TelemetryTracker } from "@/components/public/telemetry-tracker";
import { getGradesWithCounts } from "@/lib/catalog";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const grades = await getGradesWithCounts();

  return (
    <div className="relative z-0 flex min-h-screen flex-col bg-transparent text-[var(--text)] pb-24 md:pb-0">
      <SiteHeader />
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col lg:flex-row gap-6 px-4 py-5 sm:py-8">
        <GradesSidebar grades={grades} />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
      <SiteFooter />
      <MobileBottomNav />
      <AdminSidebarPanel />
      <ConsentBanner />
      <TelemetryTracker />
    </div>
  );
}
