import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiJob from "@/models/MaitriiJob";

export const runtime = "nodejs";

const MAX_LEN = 2000;

function sanitizeField(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, MAX_LEN);
}

export async function GET(req: NextRequest) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  await dbConnect();
  const jobs = await MaitriiJob.find().sort({ createdAt: -1 }).lean();

  return NextResponse.json({
    ok: true,
    jobs: jobs.map((j) => ({
      id: String(j._id),
      title: j.title,
      type: j.type,
      location: j.location,
      experience: j.experience,
      description: j.description,
    })),
  });
}

export async function POST(req: NextRequest) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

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
  const description = sanitizeField(body.description);

  if (!title || !type || !location || !experience || !description) {
    return NextResponse.json({ ok: false, error: "All fields are required" }, { status: 400 });
  }

  await dbConnect();
  const job = await MaitriiJob.create({ title, type, location, experience, description });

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
