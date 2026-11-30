import fs from "node:fs/promises";
import path from "node:path";
import type { PutObjectInput, StorageProvider } from "./types";

const MIME_BY_EXT: Record<string, string> = {
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".avif": "image/avif",
  ".pdf": "application/pdf",
  ".svg": "image/svg+xml",
};

export function sanitizeStorageKey(rawKey: string): string {
  const normalized = rawKey.replace(/\\/g, "/").replace(/^\/+/, "");
  if (!normalized || normalized.includes("..") || normalized.includes("\0")) {
    throw new Error(`Invalid storage key: "${rawKey}"`);
  }
  const cleanSegments = normalized.split("/").filter((s) => s.length > 0 && s !== ".");
  if (cleanSegments.length === 0) {
    throw new Error(`Empty storage key: "${rawKey}"`);
  }
  return cleanSegments.join("/");
}

export class LocalStorageProvider implements StorageProvider {
  readonly driver = "local" as const;
  private readonly baseDir: string;

  constructor(baseDir?: string) {
    this.baseDir = path.resolve(
      /*turbopackIgnore: true*/ baseDir ?? process.env.STORAGE_LOCAL_DIR ?? "./storage"
    );
  }

  private resolvePath(rawKey: string): { key: string; fullPath: string } {
    const key = sanitizeStorageKey(rawKey);
    const fullPath = path.resolve(this.baseDir, ...key.split("/"));
    const baseWithSep = this.baseDir.endsWith(path.sep)
      ? this.baseDir
      : `${this.baseDir}${path.sep}`;

    if (fullPath !== this.baseDir && !fullPath.startsWith(baseWithSep)) {
      throw new Error(`Path traversal rejected for key: "${rawKey}"`);
    }

    return { key, fullPath };
  }

  async putObject({ key: rawKey, body }: PutObjectInput): Promise<{ key: string; url: string }> {
    const { key, fullPath } = this.resolvePath(rawKey);
    await fs.mkdir(path.dirname(fullPath), { recursive: true });
    await fs.writeFile(fullPath, body);
    return { key, url: this.getPublicUrl(key) };
  }

  async getObject(rawKey: string): Promise<{ body: Buffer; contentType: string } | null> {
    const { fullPath } = this.resolvePath(rawKey);
    try {
      const body = await fs.readFile(fullPath);
      const ext = path.extname(fullPath).toLowerCase();
      return {
        body,
        contentType: MIME_BY_EXT[ext] ?? "application/octet-stream",
      };
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") {
        return null;
      }
      throw error;
    }
  }

  async deleteObject(rawKey: string): Promise<void> {
    const { fullPath } = this.resolvePath(rawKey);
    try {
      await fs.unlink(fullPath);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
        throw error;
      }
    }
  }

  getPublicUrl(rawKey: string): string {
    const key = sanitizeStorageKey(rawKey);
    return `/api/storage/${key}`;
  }
}
