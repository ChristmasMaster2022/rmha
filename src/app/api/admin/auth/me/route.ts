import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth/guard";

export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) {
    return NextResponse.json({ error: "Не авторизовано" }, { status: auth.status });
  }
  return NextResponse.json({ user: auth.session });
}
