import { isDatabaseConfigured, prisma } from "@/lib/db";

export const MAX_LOGIN_ATTEMPTS = 5;
export const BLOCK_DURATION_MS = 15 * 60 * 1000;

interface MemoryAttempt {
  count: number;
  blockedUntil: number | null;
}

const memoryStore = new Map<string, MemoryAttempt>();

export interface RateLimitResult {
  allowed: boolean;
  remainingAttempts: number;
  retryAfterSeconds: number;
}

export function resetMemoryRateLimiter(): void {
  memoryStore.clear();
}

export async function checkLoginRateLimit(
  key: string,
  now = Date.now(),
  forceMemory = false
): Promise<RateLimitResult> {
  if (!forceMemory && isDatabaseConfigured()) {
    try {
      const record = await prisma.loginAttempt.findUnique({ where: { key } });
      if (!record) {
        return { allowed: true, remainingAttempts: MAX_LOGIN_ATTEMPTS, retryAfterSeconds: 0 };
      }
      if (record.blockedUntil && record.blockedUntil.getTime() > now) {
        return {
          allowed: false,
          remainingAttempts: 0,
          retryAfterSeconds: Math.ceil((record.blockedUntil.getTime() - now) / 1000),
        };
      }
      if (record.blockedUntil && record.blockedUntil.getTime() <= now) {
        await prisma.loginAttempt.delete({ where: { key } }).catch(() => undefined);
        return { allowed: true, remainingAttempts: MAX_LOGIN_ATTEMPTS, retryAfterSeconds: 0 };
      }
      return {
        allowed: true,
        remainingAttempts: Math.max(0, MAX_LOGIN_ATTEMPTS - record.count),
        retryAfterSeconds: 0,
      };
    } catch {
      // Fall back to memory store if DB connection fails
    }
  }

  const record = memoryStore.get(key);
  if (!record) {
    return { allowed: true, remainingAttempts: MAX_LOGIN_ATTEMPTS, retryAfterSeconds: 0 };
  }
  if (record.blockedUntil && record.blockedUntil > now) {
    return {
      allowed: false,
      remainingAttempts: 0,
      retryAfterSeconds: Math.ceil((record.blockedUntil - now) / 1000),
    };
  }
  if (record.blockedUntil && record.blockedUntil <= now) {
    memoryStore.delete(key);
    return { allowed: true, remainingAttempts: MAX_LOGIN_ATTEMPTS, retryAfterSeconds: 0 };
  }

  return {
    allowed: true,
    remainingAttempts: Math.max(0, MAX_LOGIN_ATTEMPTS - record.count),
    retryAfterSeconds: 0,
  };
}

export async function recordFailedLogin(
  key: string,
  now = Date.now(),
  forceMemory = false
): Promise<RateLimitResult> {
  if (!forceMemory && isDatabaseConfigured()) {
    try {
      const existing = await prisma.loginAttempt.findUnique({ where: { key } });
      const prevCount =
        existing && (!existing.blockedUntil || existing.blockedUntil.getTime() > now)
          ? existing.count
          : 0;
      const nextCount = prevCount + 1;
      const blockedUntil =
        nextCount >= MAX_LOGIN_ATTEMPTS ? new Date(now + BLOCK_DURATION_MS) : null;

      await prisma.loginAttempt.upsert({
        where: { key },
        create: { key, count: nextCount, blockedUntil },
        update: { count: nextCount, blockedUntil },
      });

      return {
        allowed: nextCount < MAX_LOGIN_ATTEMPTS,
        remainingAttempts: Math.max(0, MAX_LOGIN_ATTEMPTS - nextCount),
        retryAfterSeconds: blockedUntil ? Math.ceil(BLOCK_DURATION_MS / 1000) : 0,
      };
    } catch {
      // Fall back to memory store
    }
  }

  const existing = memoryStore.get(key);
  const prevCount =
    existing && (!existing.blockedUntil || existing.blockedUntil > now) ? existing.count : 0;
  const nextCount = prevCount + 1;
  const blockedUntil = nextCount >= MAX_LOGIN_ATTEMPTS ? now + BLOCK_DURATION_MS : null;

  memoryStore.set(key, { count: nextCount, blockedUntil });

  return {
    allowed: nextCount < MAX_LOGIN_ATTEMPTS,
    remainingAttempts: Math.max(0, MAX_LOGIN_ATTEMPTS - nextCount),
    retryAfterSeconds: blockedUntil ? Math.ceil(BLOCK_DURATION_MS / 1000) : 0,
  };
}

export async function clearLoginAttempts(key: string, forceMemory = false): Promise<void> {
  memoryStore.delete(key);
  if (!forceMemory && isDatabaseConfigured()) {
    await prisma.loginAttempt.deleteMany({ where: { key } }).catch(() => undefined);
  }
}

interface GenericWindow {
  count: number;
  resetAt: number;
}

const genericLimiterStore = new Map<string, GenericWindow>();

export function getClientIp(request: Request): string {
  const vercelIp = request.headers.get("x-vercel-forwarded-for");
  if (vercelIp) return vercelIp.split(",")[0].trim();
  const realIp = request.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "unknown";
}

export function verifySameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (!host) return true;

  const allowedHosts = new Set<string>([host.toLowerCase()]);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (siteUrl) {
    try {
      allowedHosts.add(new URL(siteUrl).host.toLowerCase());
    } catch {
      // ignore invalid env
    }
  }

  if (origin) {
    try {
      return allowedHosts.has(new URL(origin).host.toLowerCase());
    } catch {
      return false;
    }
  }
  if (referer) {
    try {
      return allowedHosts.has(new URL(referer).host.toLowerCase());
    } catch {
      return false;
    }
  }

  const method = (request.method || "GET").toUpperCase();
  if (method === "POST" || method === "PUT" || method === "PATCH" || method === "DELETE") {
    return false;
  }
  return true;
}

export async function checkDistributedRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number,
  now = Date.now()
): Promise<{ allowed: boolean; retryAfterSeconds: number }> {
  if (isDatabaseConfigured()) {
    try {
      const existing = await prisma.loginAttempt.findUnique({ where: { key } });
      if (!existing || !existing.blockedUntil || existing.blockedUntil.getTime() <= now) {
        await prisma.loginAttempt.upsert({
          where: { key },
          create: { key, count: 1, blockedUntil: new Date(now + windowMs) },
          update: { count: 1, blockedUntil: new Date(now + windowMs) },
        });
        return { allowed: true, retryAfterSeconds: 0 };
      }

      if (existing.count >= maxRequests) {
        const resetMs = (existing.blockedUntil?.getTime() ?? existing.updatedAt.getTime() + windowMs) - now;
        return {
          allowed: false,
          retryAfterSeconds: Math.max(1, Math.ceil(resetMs / 1000)),
        };
      }

      await prisma.loginAttempt.update({
        where: { key },
        data: { count: { increment: 1 } },
      });
      return { allowed: true, retryAfterSeconds: 0 };
    } catch {
      // Fall back to in-memory window if DB unreachable
    }
  }

  return checkGenericRateLimit(key, maxRequests, windowMs, now);
}

export function checkGenericRateLimit(
  key: string,
  maxRequests: number,
  windowMs: number,
  now = Date.now()
): { allowed: boolean; retryAfterSeconds: number } {
  if (genericLimiterStore.size > 5000) {
    for (const [k, v] of genericLimiterStore) {
      if (v.resetAt <= now) genericLimiterStore.delete(k);
    }
  }

  const existing = genericLimiterStore.get(key);
  if (!existing || existing.resetAt <= now) {
    genericLimiterStore.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (existing.count >= maxRequests) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((existing.resetAt - now) / 1000)),
    };
  }

  existing.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}
