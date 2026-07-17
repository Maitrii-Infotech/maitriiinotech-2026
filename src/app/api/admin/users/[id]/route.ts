import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { requireAdminApi, getSessionEmailFromApiRequest } from "@/lib/adminAuth";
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

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ ok: false, error: "Invalid admin id" }, { status: 400 });
  }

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

  if (!name || !email) {
    return NextResponse.json({ ok: false, error: "Name and email are required" }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Invalid email address" }, { status: 400 });
  }
  if (password && password.length < 8) {
    return NextResponse.json({ ok: false, error: "Password must be at least 8 characters" }, { status: 400 });
  }

  await dbConnect();

  const emailTaken = await MaitriiAdmin.findOne({ email, _id: { $ne: id } }).lean();
  if (emailTaken) {
    return NextResponse.json({ ok: false, error: "An admin with that email already exists" }, { status: 409 });
  }

  const update: Record<string, unknown> = { name, email, designation, linkedinUrl, xUrl };
  if (password) update.passwordHash = hashPassword(password);

  const admin = await MaitriiAdmin.findByIdAndUpdate(id, update, { new: true }).lean();
  if (!admin) {
    return NextResponse.json({ ok: false, error: "Admin not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true, admin: toAdminJson(admin) });
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ ok: false, error: "Invalid admin id" }, { status: 400 });
  }

  await dbConnect();

  const totalAdmins = await MaitriiAdmin.countDocuments();
  if (totalAdmins <= 1) {
    return NextResponse.json({ ok: false, error: "Can't delete the last remaining admin" }, { status: 400 });
  }

  const currentEmail = getSessionEmailFromApiRequest(req);
  const target = await MaitriiAdmin.findById(id).lean();
  if (!target) {
    return NextResponse.json({ ok: false, error: "Admin not found" }, { status: 404 });
  }
  if (currentEmail && target.email === currentEmail) {
    return NextResponse.json({ ok: false, error: "You can't delete your own account" }, { status: 400 });
  }

  await MaitriiAdmin.findByIdAndDelete(id);

  return NextResponse.json({ ok: true });
}
