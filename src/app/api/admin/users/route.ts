import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiAdmin from "@/models/MaitriiAdmin";
import { hashPassword } from "@/lib/passwordHash";

export const runtime = "nodejs";

const MAX_LINE = 200;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sanitizeLine(value: unknown, maxLen = MAX_LINE): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLen);
}

function toAdminJson(admin: {
  _id: unknown;
  name: string;
  email: string;
  designation?: string;
  linkedinUrl?: string;
  xUrl?: string;
  createdAt?: Date;
}) {
  return {
    id: String(admin._id),
    name: admin.name,
    email: admin.email,
    designation: admin.designation || "",
    linkedinUrl: admin.linkedinUrl || "",
    xUrl: admin.xUrl || "",
    createdAt: admin.createdAt ? admin.createdAt.toISOString() : null,
  };
}

export async function GET(req: NextRequest) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  await dbConnect();
  const admins = await MaitriiAdmin.find().select("-passwordHash").sort({ createdAt: -1 }).lean();

  return NextResponse.json({ ok: true, admins: admins.map(toAdminJson) });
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

  const name = sanitizeLine(body.name, 100);
  const email = sanitizeLine(body.email, 200).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";
  const designation = sanitizeLine(body.designation, 100);
  const linkedinUrl = sanitizeLine(body.linkedinUrl, 300);
  const xUrl = sanitizeLine(body.xUrl, 300);

  if (!name || !email || !password) {
    return NextResponse.json({ ok: false, error: "Name, email, and password are required" }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Invalid email address" }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json({ ok: false, error: "Password must be at least 8 characters" }, { status: 400 });
  }

  await dbConnect();

  const existing = await MaitriiAdmin.findOne({ email }).lean();
  if (existing) {
    return NextResponse.json({ ok: false, error: "An admin with that email already exists" }, { status: 409 });
  }

  const admin = await MaitriiAdmin.create({
    name,
    email,
    passwordHash: hashPassword(password),
    designation,
    linkedinUrl,
    xUrl,
  });

  return NextResponse.json({ ok: true, admin: toAdminJson(admin) });
}
