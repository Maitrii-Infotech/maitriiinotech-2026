import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiBlogUploadChunk from "@/models/MaitriiBlogUploadChunk";

export const runtime = "nodejs";

// Sent as a raw binary Blob slice (not base64) so the wire size is the byte
// size — stays well under Vercel's ~4.5MB request body cap.
const MAX_CHUNK_BYTES = 4 * 1024 * 1024;
const UPLOAD_ID_RE = /^[a-zA-Z0-9-]{8,64}$/;

/** One piece of a large image upload — see uploadBlogImage() on the client. */
export async function POST(req: NextRequest) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid upload" }, { status: 400 });
  }

  const uploadId = String(formData.get("uploadId") || "");
  const index = Number(formData.get("index"));
  const chunk = formData.get("chunk");

  if (!UPLOAD_ID_RE.test(uploadId)) {
    return NextResponse.json({ ok: false, error: "Invalid uploadId" }, { status: 400 });
  }
  if (!Number.isInteger(index) || index < 0) {
    return NextResponse.json({ ok: false, error: "Invalid chunk index" }, { status: 400 });
  }
  if (!(chunk instanceof Blob) || chunk.size === 0 || chunk.size > MAX_CHUNK_BYTES) {
    return NextResponse.json({ ok: false, error: "Invalid or oversized chunk" }, { status: 400 });
  }

  await dbConnect();
  const data = Buffer.from(await chunk.arrayBuffer());
  // Upsert so a retried chunk overwrites rather than duplicating — a duplicate
  // would corrupt the assembled file.
  await MaitriiBlogUploadChunk.updateOne(
    { uploadId, index },
    { $set: { uploadId, index, data, createdAt: new Date() } },
    { upsert: true }
  );

  return NextResponse.json({ ok: true });
}
