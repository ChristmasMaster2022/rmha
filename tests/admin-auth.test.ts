import { beforeEach, describe, expect, it } from "vitest";
import { authorizeSession } from "@/lib/auth/guard";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import {
  checkLoginRateLimit,
  clearLoginAttempts,
  MAX_LOGIN_ATTEMPTS,
  recordFailedLogin,
  resetMemoryRateLimiter,
} from "@/lib/auth/rate-limit";
import { createSessionToken, verifySessionToken } from "@/lib/auth/session";

describe("Admin auth: passwords, sessions, RBAC & rate limit", () => {
  beforeEach(() => {
    resetMemoryRateLimiter();
  });

  it("hashes and verifies passwords with bcrypt", async () => {
    const hash = await hashPassword("SuperSecret123!");
    expect(hash).not.toBe("SuperSecret123!");
    expect(await verifyPassword("SuperSecret123!", hash)).toBe(true);
    expect(await verifyPassword("WrongPassword", hash)).toBe(false);
  });

  it("creates, verifies, and rejects tampered or expired session tokens", () => {
    const token = createSessionToken({
      sub: "admin_1",
      email: "admin@rmha.local",
      name: "Admin",
      role: "SUPER_ADMIN",
    });

    const verified = verifySessionToken(token);
    expect(verified).not.toBeNull();
    expect(verified?.email).toBe("admin@rmha.local");
    expect(verified?.role).toBe("SUPER_ADMIN");

    const [payloadPart, sigPart] = token.split(".");
    const tampered = `${payloadPart}.${sigPart.slice(0, -1)}${sigPart.endsWith("A") ? "B" : "A"}`;
    expect(verifySessionToken(tampered)).toBeNull();

    const expired = createSessionToken(
      {
        sub: "admin_1",
        email: "admin@rmha.local",
        name: "Admin",
        role: "EDITOR",
      },
      -10
    );
    expect(verifySessionToken(expired)).toBeNull();
  });

  it("enforces role-based authorization on /admin", () => {
    expect(authorizeSession(null)).toEqual({ ok: false, status: 401 });

    const editorToken = createSessionToken({
      sub: "ed_1",
      email: "editor@rmha.local",
      name: "Editor",
      role: "EDITOR",
    });

    expect(authorizeSession(editorToken, ["SUPER_ADMIN"])).toEqual({
      ok: false,
      status: 403,
    });

    const allowedEditor = authorizeSession(editorToken, ["SUPER_ADMIN", "EDITOR"]);
    expect(allowedEditor.ok).toBe(true);

    const superToken = createSessionToken({
      sub: "sa_1",
      email: "super@rmha.local",
      name: "Super",
      role: "SUPER_ADMIN",
    });
    expect(authorizeSession(superToken, ["SUPER_ADMIN"]).ok).toBe(true);
  });

  it("blocks login after MAX_LOGIN_ATTEMPTS and unlocks after clear or timeout", async () => {
    const key = "127.0.0.1:admin@rmha.local";
    const t0 = 1_700_000_000_000;

    for (let i = 1; i < MAX_LOGIN_ATTEMPTS; i += 1) {
      const res = await recordFailedLogin(key, t0 + i * 1000, true);
      expect(res.allowed).toBe(true);
      expect(res.remainingAttempts).toBe(MAX_LOGIN_ATTEMPTS - i);
    }

    const blocked = await recordFailedLogin(key, t0 + 6000, true);
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);

    const checkWhileBlocked = await checkLoginRateLimit(key, t0 + 10_000, true);
    expect(checkWhileBlocked.allowed).toBe(false);

    // After 16 minutes lock expires automatically
    const afterCooldown = await checkLoginRateLimit(key, t0 + 6000 + 16 * 60 * 1000, true);
    expect(afterCooldown.allowed).toBe(true);

    // Clear removes active block immediately
    await recordFailedLogin(key, t0, true);
    await clearLoginAttempts(key, true);
    const afterClear = await checkLoginRateLimit(key, t0 + 100, true);
    expect(afterClear.allowed).toBe(true);
    expect(afterClear.remainingAttempts).toBe(MAX_LOGIN_ATTEMPTS);
  });
});
