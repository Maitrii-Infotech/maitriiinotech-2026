import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { requireAdminApi } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiJobApplication from "@/models/MaitriiJobApplication";

export const runtime = "nodejs";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const unauthorized = requireAdminApi(req);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ ok: false, error: "Invalid id" }, { status: 400 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  // Build a partial update — only touch fields the caller actually sent, so
  // e.g. a status-only PATCH can't silently reset `read` back to false.
  const update: Record<string, unknown> = {};

  if ("read" in body) {
    update.read = Boolean(body.read);
  }

  if ("status" in body) {
    const ALLOWED_STATUSES = new Set(["pending", "accepted", "rejected"]);
    if (typeof body.status !== "string" || !ALLOWED_STATUSES.has(body.status)) {
      return NextResponse.json({ ok: false, error: "Invalid status" }, { status: 400 });
    }
    update.status = body.status;
  }

  if (Object.keys(update).length === 0) {
    return NextResponse.json({ ok: false, error: "Nothing to update" }, { status: 400 });
  }

  await dbConnect();
  const application = await MaitriiJobApplication.findByIdAndUpdate(id, update, {
    new: true,
  }).lean();

  if (!application) {
    return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}

export async function DELETE(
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
  const application = await MaitriiJobApplication.findByIdAndDelete(id).lean();

  if (!application) {
    return NextResponse.json({ ok: false, error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
