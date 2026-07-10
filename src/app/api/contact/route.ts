/**
 * /api/contact — sends the Contact/Careers form as an email via AWS SES
 * (SES SDK v3, not nodemailer). Used for general inquiries and job
 * applications ("Apply Now" on Careers routes here with subject
 * "Career Opportunity").
 */

import { NextRequest, NextResponse } from "next/server";
import { SESClient, SendEmailCommand } from "@aws-sdk/client-ses";
import { dbConnect } from "@/lib/mongodb";
import MaitriiContactSubmission from "@/models/MaitriiContactSubmission";

export const runtime = "nodejs";

const ses = new SESClient({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

const MAX_LEN = 5000;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Strip CR/LF so a form field can never inject extra email headers. */
function sanitizeField(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, MAX_LEN);
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  const name = sanitizeField(body.name);
  const email = sanitizeField(body.email);
  const phone = sanitizeField(body.phone);
  const company = sanitizeField(body.company);
  const subject = sanitizeField(body.subject);
  const message = sanitizeField(body.message);

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Name, email, and message are required" },
      { status: 400 }
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json({ ok: false, error: "Invalid email address" }, { status: 400 });
  }

  const recipient = process.env.CONTACT_RECIPIENT_EMAIL;
  const sender = process.env.AWS_SES_SENDER_EMAIL;
  if (!recipient || !sender) {
    return NextResponse.json(
      { ok: false, error: "Email delivery is not configured" },
      { status: 500 }
    );
  }

  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Phone", phone || "—"],
    ["Company", company || "—"],
    ["Subject", subject || "—"],
  ];

  const htmlBody = `
    <h2 style="font-family:sans-serif;color:#0B1428;">New ${escapeHtml(subject) || "Contact"} submission</h2>
    <table style="font-family:sans-serif;font-size:14px;color:#0B1428;border-collapse:collapse;">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="padding:4px 12px 4px 0;color:#666;">${escapeHtml(label)}</td><td style="padding:4px 0;"><strong>${escapeHtml(value)}</strong></td></tr>`
        )
        .join("")}
    </table>
    <p style="font-family:sans-serif;font-size:14px;color:#0B1428;white-space:pre-wrap;margin-top:16px;">${escapeHtml(message)}</p>
  `;

  const textBody = `${rows.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\n${message}`;

  try {
    await dbConnect();
    await MaitriiContactSubmission.create({ name, email, phone, company, subject, message });
  } catch (err) {
    console.error("Failed to save contact submission:", err);
    return NextResponse.json({ ok: false, error: "Failed to save message" }, { status: 500 });
  }

  // Email is a best-effort notification — the submission is already safely
  // stored above, so a transient SES failure shouldn't fail the whole request.
  try {
    await ses.send(
      new SendEmailCommand({
        Source: sender,
        Destination: { ToAddresses: [recipient] },
        ReplyToAddresses: [email],
        ConfigurationSetName: process.env.AWS_SES_CONFIGURATION_SET_NAME,
        Message: {
          Subject: { Data: `[Website] ${subject || "New contact form submission"}` },
          Body: {
            Html: { Data: htmlBody },
            Text: { Data: textBody },
          },
        },
      })
    );
  } catch (err) {
    console.error("SES send failed:", err);
  }

  return NextResponse.json({ ok: true });
}
