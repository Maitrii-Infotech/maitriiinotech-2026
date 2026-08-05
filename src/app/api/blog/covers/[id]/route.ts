import { NextRequest, NextResponse } from "next/server";
import { Readable } from "node:stream";
import mongoose from "mongoose";
import { dbConnect } from "@/lib/mongodb";
import { getCoverBucket } from "@/lib/blogCoverGridfs";

export const runtime = "nodejs";

/** Public — every visitor's browser loads GridFS-stored blog cover images
 * through this. Streams straight from GridFS instead of buffering the whole
 * file in memory first. */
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

  const downloadStream = bucket.openDownloadStream(fileId);
  const webStream = Readable.toWeb(downloadStream) as ReadableStream<Uint8Array>;

  return new NextResponse(webStream, {
    status: 200,
    headers: {
      "Content-Type": (file.metadata?.contentType as string) || "application/octet-stream",
      "Content-Length": String(file.length),
      // Mongo isn't a CDN — cache hard so we don't re-stream bytes from the
      // DB on every pageview. Content is immutable (each upload gets a new id).
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
