import { createHmac, timingSafeEqual } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "maitrii_admin_session";
const SESSION_MAX_AGE_SECONDS = 7 * 24 * 60 * 60; // 7 days

function getSecret(): string {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret) throw new Error("ADMIN_SESSION_SECRET is not set");
  return secret;
}

function sign(payload: string): string {
  return createHmac("sha256", getSecret()).update(payload).digest("hex");
}

/** Signed, expiring session token — no external JWT lib needed for a single admin user. */
export function createSessionToken(email: string): string {
  const expires = Date.now() + SESSION_MAX_AGE_SECONDS * 1000;
  const payload = `${email}|${expires}`;
  const signature = sign(payload);
  return Buffer.from(`${payload}|${signature}`).toString("base64url");
}

/** Decodes + verifies a session token, returning the signed-in email or null. */
function decodeSessionToken(token: string | undefined | null): string | null {
  if (!token) return null;

  try {
    const decoded = Buffer.from(token, "base64url").toString("utf-8");
    const parts = decoded.split("|");
    if (parts.length !== 3) return null;
    const [email, expiresStr, signature] = parts;

    const expires = Number(expiresStr);
    if (!email || !Number.isFinite(expires) || Date.now() > expires) return null;

    const expected = sign(`${email}|${expiresStr}`);
    const a = Buffer.from(signature);
    const b = Buffer.from(expected);
    if (a.length !== b.length) return null;

    return timingSafeEqual(a, b) ? email : null;
  } catch {
    return null;
  }
}

export function verifySessionToken(token: string | undefined | null): boolean {
  return decodeSessionToken(token) !== null;
}

export { SESSION_MAX_AGE_SECONDS };

/** Route handler guard — call at the top of every protected /api/admin/* route. */
export function requireAdminApi(req: NextRequest): NextResponse | null {
  const token = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!verifySessionToken(token)) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

/** Email of the currently signed-in admin, for routes that need the identity (not just the gate). */
export function getSessionEmailFromApiRequest(req: NextRequest): string | null {
  return decodeSessionToken(req.cookies.get(ADMIN_COOKIE_NAME)?.value);
}

/** Server Component guard — call at the top of every protected /admin/* page. */
export async function isAdminAuthed(): Promise<boolean> {
  const store = await cookies();
  return verifySessionToken(store.get(ADMIN_COOKIE_NAME)?.value);
}
