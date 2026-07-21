import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, createSessionToken, SESSION_MAX_AGE_SECONDS } from "@/lib/adminAuth";
import { dbConnect } from "@/lib/mongodb";
import MaitriiAdmin from "@/models/MaitriiAdmin";
import { hashPassword, verifyPassword } from "@/lib/passwordHash";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    let body: Record<string, unknown>;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
    }

    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";
    if (!email || !password) {
      return NextResponse.json({ ok: false, error: "Invalid email or password" }, { status: 401 });
    }

    await dbConnect();

    // Bootstrap: no admins exist yet — the very first login creates admin #1
    // from the env-configured credentials, then every login after is DB-backed
    // (see /admin/users for managing further admins).
    if ((await MaitriiAdmin.countDocuments()) === 0) {
      const seedEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
      const seedPassword = process.env.ADMIN_PASSWORD;
      if (!seedEmail || !seedPassword || email !== seedEmail || password !== seedPassword) {
        return NextResponse.json({ ok: false, error: "Invalid email or password" }, { status: 401 });
      }
      await MaitriiAdmin.create({
        name: "Admin",
        email: seedEmail,
        passwordHash: hashPassword(seedPassword),
        designation: "Administrator",
      });
    }

    const admin = await MaitriiAdmin.findOne({ email });
    if (!admin || !verifyPassword(password, admin.passwordHash)) {
      return NextResponse.json({ ok: false, error: "Invalid email or password" }, { status: 401 });
    }

    const token = createSessionToken(admin.email);
    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_MAX_AGE_SECONDS,
    });
    return res;
  } catch (error) {
    console.error("Admin login error:", error);
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Server error during login" },
      { status: 500 }
    );
  }
}
