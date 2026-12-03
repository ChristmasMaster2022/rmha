import { NextRequest, NextResponse } from "next/server";
import { verifySameOrigin } from "@/lib/auth/rate-limit";
import { USER_SESSION_COOKIE_NAME } from "@/lib/auth/user-session";

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(USER_SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
