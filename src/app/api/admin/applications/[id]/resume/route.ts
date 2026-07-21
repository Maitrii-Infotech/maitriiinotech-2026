import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { requireAdminApi } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiJobApplication from "@/models/MaitriiJobApplication";

export const runtime = "nodejs";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 400 });
  }

  await dbConnect();
  // .lean() would return the raw BSON Binary wrapper for a Buffer field (its
  // `.length` is a method, not a byte count) — fetch the full document so
  // Mongoose's Buffer getter casts resumeData to a real Node Buffer.
  const application = await MaitriiJobApplication.findById(id);

  if (!application) {
    return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  }

  const resumeBuffer = application.resumeData as unknown as Buffer;
  if (!resumeBuffer || !Buffer.isBuffer(resumeBuffer) || resumeBuffer.length === 0) {
    return NextResponse.json({ ok: false, error: "Resume file missing" }, { status: 404 });
  }

  const safeName = (application.resumeFilename || "resume").replace(/[^\w.\- ()[\]]+/g, "_");

  return new NextResponse(new Uint8Array(resumeBuffer), {
    status: 200,
    headers: {
      "Content-Type": application.resumeContentType || "application/octet-stream",
      "Content-Disposition": `attachment; filename="${safeName}"`,
      "Content-Length": String(resumeBuffer.length),
    },
  });
}
