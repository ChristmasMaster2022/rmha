import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createSessionToken, SESSION_COOKIE_NAME } from "@/lib/auth/session";

let mockCookieValue: string | undefined;

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) =>
      name === SESSION_COOKIE_NAME && mockCookieValue
        ? { name, value: mockCookieValue }
        : undefined,
  }),
}));

import { GET as getMe } from "@/app/api/admin/auth/me/route";
import { GET as getBooks, POST as postBook } from "@/app/api/admin/books/route";
import { GET as getDicts } from "@/app/api/admin/dictionaries/route";
import { GET as getReports } from "@/app/api/admin/reports/route";
import { GET as getUsers, POST as postUser } from "@/app/api/admin/users/route";

describe("Admin API routes protection (/api/admin/**)", () => {
  beforeEach(() => {
    mockCookieValue = undefined;
  });

  it("rejects unauthenticated requests with 401 on all protected admin routes", async () => {
    const req = new NextRequest("http://localhost:3000/api/admin/books");

    expect((await getMe()).status).toBe(401);
    expect((await getBooks(req)).status).toBe(401);
    expect((await postBook(req)).status).toBe(401);
    expect((await getDicts()).status).toBe(401);
    expect((await getReports()).status).toBe(401);
    expect((await getUsers()).status).toBe(401);
    expect((await postUser(req)).status).toBe(401);
  });

  it("rejects tampered tokens with 401", async () => {
    mockCookieValue = "invalid.token.signature";
    const req = new NextRequest("http://localhost:3000/api/admin/books");

    expect((await getMe()).status).toBe(401);
    expect((await getBooks(req)).status).toBe(401);
  });

  it("forbids EDITOR from accessing SUPER_ADMIN-only /api/admin/users (403)", async () => {
    mockCookieValue = createSessionToken({
      sub: "ed-1",
      email: "editor@rmha.local",
      name: "Editor",
      role: "EDITOR",
    });

    expect((await getMe()).status).toBe(200);
    expect((await getUsers()).status).toBe(403);

    const req = new NextRequest("http://localhost:3000/api/admin/users", { method: "POST" });
    expect((await postUser(req)).status).toBe(403);
  });
});
