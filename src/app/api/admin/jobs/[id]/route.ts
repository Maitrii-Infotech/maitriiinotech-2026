import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { requireAdminApi } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiJob from "@/models/MaitriiJob";

export const runtime = "nodejs";

const MAX_LEN = 2000;
const MAX_DESC = 5000;

function sanitizeField(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, MAX_LEN);
}

function sanitizeDescription(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/\r\n/g, "\n").trim().slice(0, MAX_DESC);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ ok: false, error: "Invalid job id" }, { status: 400 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  const title = sanitizeField(body.title);
  const type = sanitizeField(body.type);
  const location = sanitizeField(body.location);
  const experience = sanitizeField(body.experience);
  const description = sanitizeDescription(body.description);

  if (!title || !type || !location || !experience || !description) {
    return NextResponse.json({ ok: false, error: "All fields are required" }, { status: 400 });
  }

  await dbConnect();
  const job = await MaitriiJob.findByIdAndUpdate(
    id,
    { title, type, location, experience, description },
    { new: true }
  ).lean();

  if (!job) {
    return NextResponse.json({ ok: false, error: "Job not found" }, { status: 404 });
  }

  return NextResponse.json({
    ok: true,
    job: {
      id: String(job._id),
      title: job.title,
      type: job.type,
      location: job.location,
      experience: job.experience,
      description: job.description,
    },
  });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ ok: false, error: "Invalid job id" }, { status: 400 });
  }

  await dbConnect();
  const job = await MaitriiJob.findByIdAndDelete(id).lean();

  if (!job) {
    return NextResponse.json({ ok: false, error: "Job not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
