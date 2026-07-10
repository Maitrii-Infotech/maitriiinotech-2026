import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiJobApplication from "@/models/MaitriiJobApplication";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  await dbConnect();
  // exclude resumeData — it's the raw file bytes, fetched separately per-download
  const applications = await MaitriiJobApplication.find()
    .select("-resumeData")
    .sort({ createdAt: -1 })
    .lean();

  return NextResponse.json({
    ok: true,
    applications: applications.map((a) => ({
      id: String(a._id),
      positionTitle: a.positionTitle,
      name: a.name,
      email: a.email,
      phone: a.phone,
      message: a.message,
      resumeFilename: a.resumeFilename,
      read: a.read,
      status: a.status,
      createdAt: a.createdAt,
    })),
  });
}
