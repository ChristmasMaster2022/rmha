import crypto from "node:crypto";
import { cookies } from "next/headers";

export interface UserSessionPayload {
  sub: string;
  email: string;
  name: string;
  gradeNumber: number;
  exp: number;
}

export const USER_SESSION_COOKIE_NAME = "rmha_user_session";
export const USER_SESSION_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 днів

const DEV_FALLBACK_SECRET = "rmha-dev-only-secret-do-not-use-in-production-32chars";

function getSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (secret && secret.length >= 16) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET must be set in production");
  }
  return DEV_FALLBACK_SECRET;
}

function base64UrlEncode(input: Buffer | string): string {
  return Buffer.from(input)
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function base64UrlDecode(input: string): Buffer {
  const padded = input.replace(/-/g, "+").replace(/_/g, "/");
  const mod = padded.length % 4;
  return Buffer.from(mod === 0 ? padded : padded + "=".repeat(4 - mod), "base64");
}

function sign(data: string): string {
  return base64UrlEncode(crypto.createHmac("sha256", getSecret()).update(data).digest());
}

export function createUserSessionToken(
  user: Omit<UserSessionPayload, "exp">,
  ttlSeconds = USER_SESSION_TTL_SECONDS
): string {
  const payload: UserSessionPayload = {
    ...user,
    exp: Math.floor(Date.now() / 1000) + ttlSeconds,
  };
  const encoded = base64UrlEncode(JSON.stringify(payload));
  return `${encoded}.${sign(encoded)}`;
}

export function verifyUserSessionToken(token: string | undefined | null): UserSessionPayload | null {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, providedSig] = parts;
  if (!encoded || !providedSig) return null;

  const expectedSig = sign(encoded);
  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const parsed = JSON.parse(base64UrlDecode(encoded).toString("utf8")) as UserSessionPayload;
    if (!parsed.sub || !parsed.email || typeof parsed.exp !== "number") return null;
    if (parsed.exp <= Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getUserSession(): Promise<UserSessionPayload | null> {
  const cookieStore = await cookies();
  return verifyUserSessionToken(cookieStore.get(USER_SESSION_COOKIE_NAME)?.value);
}
