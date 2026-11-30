export interface PutObjectInput {
  key: string;
  body: Buffer | Uint8Array;
  contentType: string;
}

export interface StorageProvider {
  readonly driver: "local" | "s3";
  putObject(input: PutObjectInput): Promise<{ key: string; url: string }>;
  getObject(key: string): Promise<{ body: Buffer; contentType: string } | null>;
  deleteObject(key: string): Promise<void>;
  getPublicUrl(key: string): string;
  createPresignedPutUrl?(
    key: string,
    contentType: string,
    expiresInSeconds?: number
  ): Promise<string>;
}
