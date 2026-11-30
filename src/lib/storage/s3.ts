import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { sanitizeStorageKey } from "./local";
import type { PutObjectInput, StorageProvider } from "./types";

export class S3StorageProvider implements StorageProvider {
  readonly driver = "s3" as const;
  private readonly client: S3Client;
  private readonly bucket: string;
  private readonly publicBaseUrl: string;

  constructor() {
    const bucket = process.env.S3_BUCKET;
    const accessKeyId = process.env.S3_ACCESS_KEY_ID;
    const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY;

    if (!bucket || !accessKeyId || !secretAccessKey) {
      throw new Error("S3StorageProvider requires S3_BUCKET, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY");
    }

    this.bucket = bucket;
    this.publicBaseUrl = (process.env.S3_PUBLIC_URL ?? "").replace(/\/+$/, "");

    this.client = new S3Client({
      region: process.env.S3_REGION || "auto",
      endpoint: process.env.S3_ENDPOINT || undefined,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    });
  }

  async putObject({
    key: rawKey,
    body,
    contentType,
  }: PutObjectInput): Promise<{ key: string; url: string }> {
    const key = sanitizeStorageKey(rawKey);
    await this.client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: body,
        ContentType: contentType,
      })
    );
    return { key, url: this.getPublicUrl(key) };
  }

  async getObject(rawKey: string): Promise<{ body: Buffer; contentType: string } | null> {
    const key = sanitizeStorageKey(rawKey);
    try {
      const response = await this.client.send(
        new GetObjectCommand({
          Bucket: this.bucket,
          Key: key,
        })
      );
      if (!response.Body) return null;
      const bytes = await response.Body.transformToByteArray();
      return {
        body: Buffer.from(bytes),
        contentType: response.ContentType ?? "application/octet-stream",
      };
    } catch {
      return null;
    }
  }

  async deleteObject(rawKey: string): Promise<void> {
    const key = sanitizeStorageKey(rawKey);
    await this.client.send(
      new DeleteObjectCommand({
        Bucket: this.bucket,
        Key: key,
      })
    );
  }

  getPublicUrl(rawKey: string): string {
    const key = sanitizeStorageKey(rawKey);
    if (this.publicBaseUrl) {
      return `${this.publicBaseUrl}/${key}`;
    }
    return `/api/storage/${key}`;
  }

  async createPresignedPutUrl(
    rawKey: string,
    contentType: string,
    expiresInSeconds = 900
  ): Promise<string> {
    const key = sanitizeStorageKey(rawKey);
    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: key,
      ContentType: contentType,
    });
    return getSignedUrl(this.client, command, { expiresIn: expiresInSeconds });
  }
}
