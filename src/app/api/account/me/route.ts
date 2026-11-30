import { NextResponse } from "next/server";
import { getUserSession } from "@/lib/auth/user-session";
import { isDatabaseConfigured, prisma, withDbTimeout } from "@/lib/db";

export async function GET() {
  const dbConfigured = isDatabaseConfigured();
  const session = await getUserSession();

  if (!session) {
    return NextResponse.json({ user: null, bookSlugs: [], dbConfigured });
  }

  let bookSlugs: string[] = [];
  if (dbConfigured) {
    try {
      const rows = await withDbTimeout(
        prisma.userBook.findMany({
          where: { userId: session.sub },
          orderBy: { createdAt: "desc" },
          select: { bookSlug: true },
        }),
        1000
      );
      bookSlugs = rows.map((r) => r.bookSlug);
    } catch {
      // ignore if DB unreachable
    }
  }

  return NextResponse.json({
    user: {
      id: session.sub,
      email: session.email,
      name: session.name,
      gradeNumber: session.gradeNumber,
    },
    bookSlugs,
    dbConfigured,
  });
}
