import type { Metadata } from "next";
import { AccountView } from "@/components/public/account-view";
import { Breadcrumbs } from "@/components/public/breadcrumbs";
import { getUserSession } from "@/lib/auth/user-session";
import { searchCatalog } from "@/lib/catalog";
import { isDatabaseConfigured, prisma, withDbTimeout } from "@/lib/db";

export const metadata: Metadata = {
  title: "Мій акаунт",
  description: "Створіть акаунт і оберіть свої шкільні підручники для швидкого доступу на головній.",
};

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const dbConfigured = isDatabaseConfigured();
  const [session, catalogRes] = await Promise.all([
    getUserSession(),
    searchCatalog({ limit: 100 }),
  ]);

  let bookSlugs: string[] = [];
  if (session && dbConfigured) {
    try {
      const rows = await withDbTimeout(
        prisma.userBook.findMany({
          where: { userId: session.sub },
          orderBy: { createdAt: "desc" },
          select: { bookSlug: true },
        }),
        800
      );
      bookSlugs = rows.map((r) => r.bookSlug);
    } catch {
      // ignore if DB unreachable
    }
  }

  return (
    <div className="space-y-6">
      <Breadcrumbs items={[{ label: "Головна", href: "/" }, { label: "Акаунт" }]} />

      <div>
        <h1 className="text-2xl font-bold tracking-tight">Мій акаунт</h1>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Зберігайте свої підручники в профілі, щоб вони завжди були першими на головній.
        </p>
      </div>

      <AccountView
        initialUser={
          session
            ? {
                id: session.sub,
                email: session.email,
                name: session.name,
                gradeNumber: session.gradeNumber,
              }
            : null
        }
        initialBookSlugs={bookSlugs}
        allBooks={catalogRes.books}
        dbConfigured={dbConfigured}
      />
    </div>
  );
}
