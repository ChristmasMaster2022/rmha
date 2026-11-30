import { LocalStorageProvider } from "./local";
import { S3StorageProvider } from "./s3";
import type { StorageProvider } from "./types";

let cachedProvider: StorageProvider | null = null;

export function getStorage(): StorageProvider {
  if (cachedProvider) return cachedProvider;

  const useS3 =
    process.env.STORAGE_DRIVER === "s3" &&
    Boolean(process.env.S3_BUCKET) &&
    Boolean(process.env.S3_ACCESS_KEY_ID) &&
    Boolean(process.env.S3_SECRET_ACCESS_KEY);

  cachedProvider = useS3 ? new S3StorageProvider() : new LocalStorageProvider();
  return cachedProvider;
}

export type { PutObjectInput, StorageProvider } from "./types";
export { LocalStorageProvider, sanitizeStorageKey } from "./local";
export { S3StorageProvider } from "./s3";
