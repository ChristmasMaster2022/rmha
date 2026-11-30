import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  dbUnavailableUntil: number | undefined;
};

const DB_RETRY_COOLDOWN_MS = 5 * 60 * 1000; // 5 хвилин

export function isDatabaseConfigured(): boolean {
  if (process.env.VITEST) return false;
  return Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim().length > 0);
}

export function isDbTemporarilyUnavailable(): boolean {
  return Date.now() < (globalForPrisma.dbUnavailableUntil ?? 0);
}

export function markDbUnavailable(): void {
  globalForPrisma.dbUnavailableUntil = Date.now() + DB_RETRY_COOLDOWN_MS;
}

export function withDbTimeout<T>(promise: Promise<T>, ms = 5000): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("DB_TIMEOUT")), ms)
    ),
  ]);
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
