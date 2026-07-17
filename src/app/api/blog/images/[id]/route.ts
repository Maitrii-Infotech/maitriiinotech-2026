import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { dbConnect } from "@/lib/mongodb";
import MaitriiBlogImage from "@/models/MaitriiBlogImage";

export const runtime = "nodejs";

/** Public — every visitor's browser loads blog cover/inline images through this. */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 404 });
  }

  await dbConnect();
  // Full (non-lean) doc — .lean() would return the raw BSON Binary wrapper
  // instead of a real Node Buffer for the `data` field.
  const image = await MaitriiBlogImage.findById(id);

  if (!image) {
    return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  }

  const buffer = image.data as unknown as Buffer;

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": image.contentType,
      "Content-Length": String(buffer.length),
      // Mongo isn't a CDN — cache hard so we don't re-read bytes from the DB
      // on every pageview. Content is immutable (each upload gets a new id).
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
