import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiBlogImage from "@/models/MaitriiBlogImage";

export const runtime = "nodejs";

// Stays comfortably under Vercel Hobby's ~4.5MB request body cap.
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/svg+xml"];

export async function POST(req: NextRequest) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid upload" }, { status: 400 });
  }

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

  await dbConnect();
  const buffer = Buffer.from(await file.arrayBuffer());
  const image = await MaitriiBlogImage.create({
    data: buffer,
    contentType: file.type,
    filename: file.name.slice(0, 200),
    size: file.size,
  });

  return NextResponse.json({ ok: true, url: `/api/blog/images/${image._id}` });
}
