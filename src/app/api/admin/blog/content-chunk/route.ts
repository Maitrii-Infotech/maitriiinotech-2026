import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiBlogContentChunk from "@/models/MaitriiBlogContentChunk";

export const runtime = "nodejs";

// Comfortably under Vercel Hobby's ~4.5MB request body cap even after JSON escaping.
const MAX_CHUNK_CHARS = 2 * 1024 * 1024;
const UPLOAD_ID_RE = /^[a-zA-Z0-9-]{8,64}$/;

/** One piece of a large post body — see BlogPostForm's chunked-submit path. */
export async function POST(req: NextRequest) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  const uploadId = typeof body.uploadId === "string" ? body.uploadId : "";
  const index = typeof body.index === "number" ? body.index : NaN;
  const chunk = typeof body.chunk === "string" ? body.chunk : "";

  if (!UPLOAD_ID_RE.test(uploadId)) {
    return NextResponse.json({ ok: false, error: "Invalid uploadId" }, { status: 400 });
  }
  if (!Number.isInteger(index) || index < 0) {
    return NextResponse.json({ ok: false, error: "Invalid chunk index" }, { status: 400 });
  }
  if (!chunk || chunk.length > MAX_CHUNK_CHARS) {
    return NextResponse.json({ ok: false, error: "Invalid or oversized chunk" }, { status: 400 });
  }

  await dbConnect();
  await MaitriiBlogContentChunk.create({ uploadId, index, chunk });

  return NextResponse.json({ ok: true });
}
