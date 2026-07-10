/**
 * /api/careers/apply — job application submissions.
 *
 * Sends the applicant's details + resume as an email via AWS SES
 * (SendRawEmailCommand, hand-built MIME — no nodemailer). Attachments
 * require SES's raw-message API since the simple SendEmail API has no
 * attachment support.
 */

import { NextRequest, NextResponse } from "next/server";
import { SESClient, SendEmailCommand, SendRawEmailCommand } from "@aws-sdk/client-ses";
import { randomUUID } from "crypto";
import mongoose from "mongoose";
import { dbConnect } from "@/lib/mongodb";
import MaitriiJob from "@/models/MaitriiJob";
import MaitriiJobApplication from "@/models/MaitriiJobApplication";

export const runtime = "nodejs";

const ses = new SESClient({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
});

const MAX_LEN = 2000;
const MAX_RESUME_BYTES = 4 * 1024 * 1024; // 4MB — keeps the base64 raw message well under SES's 10MB limit
const ALLOWED_RESUME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Strip CR/LF so a form field can never inject extra email/MIME headers. */
function sanitizeField(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, MAX_LEN);
}

/** RFC 2045 requires base64 body lines wrapped at 76 chars. */
function chunkBase64(base64: string): string {
  return base64.replace(/(.{76})/g, "$1\r\n");
}

export async function POST(req: NextRequest) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body" }, { status: 400 });
  }

  const name = sanitizeField(form.get("name"));
  const email = sanitizeField(form.get("email"));
  const phone = sanitizeField(form.get("phone"));
  const positionId = sanitizeField(form.get("position"));
  const message = sanitizeField(form.get("message"));
  const resume = form.get("resume");

  if (!name || !email || !positionId) {
    return NextResponse.json(
      { ok: false, error: "Name, email, and position are required" },
      { status: 400 }
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return NextResponse.json({ ok: false, error: "Invalid email address" }, { status: 400 });
  }

  if (!mongoose.isValidObjectId(positionId)) {
    return NextResponse.json({ ok: false, error: "Invalid position" }, { status: 400 });
  }

  await dbConnect();
  const job = await MaitriiJob.findById(positionId).lean();
  if (!job) {
    return NextResponse.json({ ok: false, error: "This position is no longer open" }, { status: 404 });
  }
  const positionTitle = job.title;

  if (!(resume instanceof File) || resume.size === 0) {
    return NextResponse.json({ ok: false, error: "Resume is required" }, { status: 400 });
  }
  if (resume.size > MAX_RESUME_BYTES) {
    return NextResponse.json({ ok: false, error: "Resume must be under 4MB" }, { status: 400 });
  }
  if (resume.type && !ALLOWED_RESUME_TYPES.has(resume.type)) {
    return NextResponse.json(
      { ok: false, error: "Resume must be a PDF or Word document" },
      { status: 400 }
    );
  }

  const recipient = process.env.CONTACT_RECIPIENT_EMAIL;
  const sender = process.env.AWS_SES_SENDER_EMAIL;
  if (!recipient || !sender) {
    return NextResponse.json(
      { ok: false, error: "Email delivery is not configured" },
      { status: 500 }
    );
  }

  const resumeBuffer = Buffer.from(await resume.arrayBuffer());
  const resumeFilename = sanitizeField(resume.name) || "resume";

  // Save first so the email can link straight to this record's resume
  // download (admin-authenticated) alongside the attached copy.
  let applicationId: string;
  try {
    const application = await MaitriiJobApplication.create({
      jobId: job._id,
      positionTitle,
      name,
      email,
      phone,
      message,
      resumeFilename,
      resumeContentType: resume.type || "application/octet-stream",
      resumeData: resumeBuffer,
    });
    applicationId = String(application._id);
  } catch (err) {
    console.error("Failed to save job application:", err);
    return NextResponse.json({ ok: false, error: "Failed to save application" }, { status: 500 });
  }

  const resumeLink = `${req.nextUrl.origin}/api/admin/applications/${applicationId}/resume`;

  const rows: [string, string][] = [
    ["Position", positionTitle],
    ["Name", name],
    ["Email", email],
    ["Phone", phone || "—"],
  ];

  const htmlBody = `
    <h2 style="font-family:sans-serif;color:#0B1428;">New job application: ${escapeHtml(positionTitle)}</h2>
    <table style="font-family:sans-serif;font-size:14px;color:#0B1428;border-collapse:collapse;">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="padding:4px 12px 4px 0;color:#666;">${escapeHtml(label)}</td><td style="padding:4px 0;"><strong>${escapeHtml(value)}</strong></td></tr>`
        )
        .join("")}
      <tr><td style="padding:4px 12px 4px 0;color:#666;">Resume</td><td style="padding:4px 0;"><a href="${resumeLink}" style="color:#E63746;">${escapeHtml(resumeFilename)}</a> (also attached, admin login required)</td></tr>
    </table>
    <p style="font-family:sans-serif;font-size:14px;color:#0B1428;white-space:pre-wrap;margin-top:16px;">${escapeHtml(message)}</p>
  `;
  const textBody = `${rows.map(([label, value]) => `${label}: ${value}`).join("\n")}\nResume: ${resumeLink} (also attached, admin login required)\n\n${message}`;

  const boundary = `----=_Boundary_${randomUUID()}`;
  const subject = `[Careers] ${positionTitle} — ${name}`;

  const mime = [
    `From: ${sender}`,
    `To: ${recipient}`,
    `Reply-To: ${email}`,
    `Subject: ${subject}`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    'Content-Type: multipart/alternative; boundary="alt_' + boundary + '"',
    "",
    `--alt_${boundary}`,
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: 7bit",
    "",
    textBody,
    "",
    `--alt_${boundary}`,
    "Content-Type: text/html; charset=UTF-8",
    "Content-Transfer-Encoding: 7bit",
    "",
    htmlBody,
    "",
    `--alt_${boundary}--`,
    "",
    `--${boundary}`,
    `Content-Type: ${resume.type || "application/octet-stream"}; name="${resumeFilename}"`,
    `Content-Disposition: attachment; filename="${resumeFilename}"`,
    "Content-Transfer-Encoding: base64",
    "",
    chunkBase64(resumeBuffer.toString("base64")),
    "",
    `--${boundary}--`,
    "",
  ].join("\r\n");

  // Both emails below are best-effort notifications — the application is
  // already safely stored above, so a transient SES failure shouldn't fail
  // the whole request.

  // 1. Notify the admin, with the resume attached.
  try {
    await ses.send(
      new SendRawEmailCommand({
        Source: sender,
        Destinations: [recipient],
        ConfigurationSetName: process.env.AWS_SES_CONFIGURATION_SET_NAME,
        RawMessage: { Data: Buffer.from(mime, "utf-8") },
      })
    );
  } catch (err) {
    console.error("SES raw send failed:", err);
  }

  // 2. Confirm receipt to the applicant.
  try {
    await ses.send(
      new SendEmailCommand({
        Source: sender,
        Destination: { ToAddresses: [email] },
        ConfigurationSetName: process.env.AWS_SES_CONFIGURATION_SET_NAME,
        Message: {
          Subject: { Data: `We've received your application — ${positionTitle}` },
          Body: {
            Html: {
              Data: `
                <p style="font-family:sans-serif;font-size:14px;color:#0B1428;">Hi ${escapeHtml(name)},</p>
                <p style="font-family:sans-serif;font-size:14px;color:#0B1428;">
                  Thanks for applying for <strong>${escapeHtml(positionTitle)}</strong> at Maitrii Infotech.
                  We've received your application and resume, and our team will review it shortly.
                  If you're a good fit, we'll reach out to you at this email address.
                </p>
                <p style="font-family:sans-serif;font-size:14px;color:#0B1428;">— Team Maitrii Infotech</p>
              `,
            },
            Text: {
              Data: `Hi ${name},\n\nThanks for applying for ${positionTitle} at Maitrii Infotech. We've received your application and resume, and our team will review it shortly. If you're a good fit, we'll reach out to you at this email address.\n\n— Team Maitrii Infotech`,
            },
          },
        },
      })
    );
  } catch (err) {
    console.error("Applicant confirmation email failed:", err);
  }

  return NextResponse.json({ ok: true });
}
