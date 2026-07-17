import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi, getSessionEmailFromApiRequest } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiAdmin from "@/models/MaitriiAdmin";

export const runtime = "nodejs";

/** The signed-in admin's own profile — used to auto-fill blog author fields. */
export async function GET(req: NextRequest) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  const email = getSessionEmailFromApiRequest(req);
  if (!email) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  await dbConnect();
  const admin = await MaitriiAdmin.findOne({ email }).select("-passwordHash").lean();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Admin not found" }, { status: 404 });
  }

  return NextResponse.json({
    ok: true,
    admin: {
      id: String(admin._id),
      name: admin.name,
      email: admin.email,
      designation: admin.designation || "",
      linkedinUrl: admin.linkedinUrl || "",
      xUrl: admin.xUrl || "",
    },
  });
}
