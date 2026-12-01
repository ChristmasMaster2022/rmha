import { NextRequest, NextResponse } from "next/server";
import { getStorage, sanitizeStorageKey } from "@/lib/storage";

export const runtime = "nodejs";

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ key: string[] }> }
) {
  const { key: segments } = await context.params;
  let safeKey: string;
  try {
    safeKey = sanitizeStorageKey(segments.join("/"));
  } catch {
    return NextResponse.json({ error: "Invalid key" }, { status: 400 });
  }

  const storage = getStorage();
  const obj = await storage.getObject(safeKey);
  if (!obj) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return new NextResponse(new Uint8Array(obj.body), {
    status: 200,
    headers: {
      "Content-Type": obj.contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "sandbox",
    },
  });
}
