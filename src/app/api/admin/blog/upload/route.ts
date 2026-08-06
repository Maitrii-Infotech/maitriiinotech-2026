import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiBlogImage from "@/models/MaitriiBlogImage";
import MaitriiBlogUploadChunk from "@/models/MaitriiBlogUploadChunk";
import { getCoverBucket } from "@/lib/blogCoverGridfs";

export const runtime = "nodejs";

// Single-shot uploads stay under Vercel's ~4.5MB request body cap. Anything
// bigger comes in through /api/admin/blog/upload-chunk and gets finalized here,
// so the real ceiling for the user is MAX_TOTAL_BYTES, not this.
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const MAX_TOTAL_BYTES = 25 * 1024 * 1024;
// Inline Tiptap images are stored as a Buffer field inside one document, and
// Mongo caps a document at 16MB. Covers go to GridFS so they don't share this.
const MAX_INLINE_BYTES = 15 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml"];
const UPLOAD_ID_RE = /^[a-zA-Z0-9-]{8,64}$/;

/** Stitches the pieces a chunked upload left behind, then clears them. */
async function assembleChunks(
  uploadId: string,
  totalChunks: number
): Promise<{ buffer: Buffer } | { error: string }> {
  const chunks = await MaitriiBlogUploadChunk.find({ uploadId }).sort({ index: 1 }).lean();
  if (chunks.length === 0) {
    return { error: "Upload not found or expired — please try again" };
  }
  if (chunks.length !== totalChunks) {
    await MaitriiBlogUploadChunk.deleteMany({ uploadId });
    return { error: `Upload incomplete (${chunks.length}/${totalChunks} parts) — please try again` };
  }
  // Guard the gap too: sorted indexes must be exactly 0..n-1, otherwise a
  // duplicate-plus-missing pair would pass the count check and assemble wrong.
  for (let i = 0; i < chunks.length; i++) {
    if (chunks[i].index !== i) {
      await MaitriiBlogUploadChunk.deleteMany({ uploadId });
      return { error: "Upload corrupted — please try again" };
    }
  }

  const buffer = Buffer.concat(chunks.map((c) => Buffer.from(c.data as unknown as Buffer)));
  await MaitriiBlogUploadChunk.deleteMany({ uploadId });

  if (buffer.length > MAX_TOTAL_BYTES) {
    return { error: "Image must be 25MB or smaller" };
  }
  return { buffer };
}

export async function POST(req: NextRequest) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid upload" }, { status: 400 });
  }

  await dbConnect();

  let buffer: Buffer;
  let contentType: string;
  let filename: string;

  const uploadId = String(formData.get("uploadId") || "");
  if (uploadId) {
    // Chunked path — the bytes are already in Mongo, this call just finalizes.
    if (!UPLOAD_ID_RE.test(uploadId)) {
      return NextResponse.json({ ok: false, error: "Invalid uploadId" }, { status: 400 });
    }
    const totalChunks = Number(formData.get("totalChunks"));
    if (!Number.isInteger(totalChunks) || totalChunks < 1) {
      return NextResponse.json({ ok: false, error: "Invalid chunk count" }, { status: 400 });
    }
    contentType = String(formData.get("contentType") || "");
    if (!ALLOWED_TYPES.includes(contentType)) {
      await MaitriiBlogUploadChunk.deleteMany({ uploadId });
      return NextResponse.json({ ok: false, error: "Unsupported image type" }, { status: 400 });
    }
    filename = String(formData.get("filename") || "upload").slice(0, 200);

    const result = await assembleChunks(uploadId, totalChunks);
    if ("error" in result) {
      return NextResponse.json({ ok: false, error: result.error }, { status: 400 });
    }
    buffer = result.buffer;
  } else {
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ ok: false, error: "No file provided" }, { status: 400 });
    }
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json({ ok: false, error: "Unsupported image type" }, { status: 400 });
    }
    if (file.size > MAX_IMAGE_BYTES) {
      return NextResponse.json({ ok: false, error: "Image must be 4MB or smaller" }, { status: 400 });
    }
    buffer = Buffer.from(await file.arrayBuffer());
    contentType = file.type;
    filename = file.name.slice(0, 200);
  }

  // Cover images (BlogPostForm's "Replace image") go to GridFS; inline
  // Tiptap content images (this route's other caller) keep the existing
  // Buffer-in-document MaitriiBlogImage path — no need to touch a flow
  // that already works and wasn't asked to change.
  const type = formData.get("type");
  if (type !== "cover" && buffer.length > MAX_INLINE_BYTES) {
    // Inline images live inside a single Mongo document, which caps at 16MB.
    return NextResponse.json(
      { ok: false, error: "Inline images must be 15MB or smaller — use a cover image for larger files" },
      { status: 400 }
    );
  }

  if (type === "cover") {
    const bucket = getCoverBucket();
    // mongodb driver v7 dropped the top-level `contentType` GridFS field —
    // it lives in `metadata` now, read back the same way in the GET route.
    const uploadStream = bucket.openUploadStream(filename, {
      metadata: { contentType },
    });
    await new Promise<void>((resolve, reject) => {
      uploadStream.on("finish", () => resolve());
      uploadStream.on("error", reject);
      uploadStream.end(buffer);
    });
    return NextResponse.json({ ok: true, url: `/api/blog/covers/${uploadStream.id}` });
  }

  const image = await MaitriiBlogImage.create({
    data: buffer,
    contentType,
    filename,
    size: buffer.length,
  });

  return NextResponse.json({ ok: true, url: `/api/blog/images/${image._id}` });
}
