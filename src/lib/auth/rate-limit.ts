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
