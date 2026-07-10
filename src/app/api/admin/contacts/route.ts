import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiContactSubmission from "@/models/MaitriiContactSubmission";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  await dbConnect();
  const submissions = await MaitriiContactSubmission.find().sort({ createdAt: -1 }).lean();

  return NextResponse.json({
    ok: true,
    submissions: submissions.map((s) => ({
      id: String(s._id),
      name: s.name,
      email: s.email,
      phone: s.phone,
      company: s.company,
      subject: s.subject,
      message: s.message,
      read: s.read,
      createdAt: s.createdAt,
    })),
  });
}
