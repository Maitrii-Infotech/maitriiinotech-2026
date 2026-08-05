import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { dbConnect } from "@/lib/mongodb";
import { getCoverBucket } from "@/lib/blogCoverGridfs";

export const runtime = "nodejs";

/** Public — every visitor's browser loads GridFS-stored blog cover images
 * through this. Buffers the file rather than piping via Readable.toWeb() —
 * that bridge crashed the Turbopack dev worker on every request after the
 * first compile (repro'd locally: 1st hit 200, every hit after 500). Cover
 * images are a few MB at most, so buffering costs nothing meaningful. */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 404 });
  }

  await dbConnect();
  const bucket = getCoverBucket();
  const fileId = new mongoose.Types.ObjectId(id);

  const [file] = await bucket.find({ _id: fileId }).toArray();
  if (!file) {
    return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  }

  const chunks: Buffer[] = [];
  await new Promise<void>((resolve, reject) => {
    bucket
      .openDownloadStream(fileId)
      .on("data", (chunk: Buffer) => chunks.push(chunk))
      .on("error", reject)
      .on("end", () => resolve());
  });
  const buffer = Buffer.concat(chunks);

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": (file.metadata?.contentType as string) || "application/octet-stream",
      "Content-Length": String(buffer.length),
      // Mongo isn't a CDN — cache hard so we don't re-read bytes from the
      // DB on every pageview. Content is immutable (each upload gets a new id).
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
