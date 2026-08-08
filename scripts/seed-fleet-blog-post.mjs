// Seeds 1 more long-form, original blog post with a brand-themed cover image.
// Same pattern as seed-it-blog-posts.mjs: navy-gradient SVG canvas + hand-drawn
// coral icon, rasterized to PNG via sharp, uploaded straight to MongoDB
// GridFS (bucket "blogCovers", served via /api/blog/covers/[id]) — never
// written to public/, so it's live the moment this script finishes.
// Grounded in the real Fleet & Logistics TMS product (Next.js, GPS Telematics
// API, Socket.IO, PWA — live in production, listed in src/data/portfolio.ts).
// Run: node --env-file=.env.local scripts/seed-fleet-blog-post.mjs
import mongoose from "mongoose";
import { GridFSBucket } from "mongodb";
import sharp from "sharp";

function uploadToGridFs(bucket, filename, buffer, contentType) {
  return new Promise((resolve, reject) => {
    const uploadStream = bucket.openUploadStream(filename, { metadata: { contentType } });
    uploadStream.on("finish", () => resolve(uploadStream.id));
    uploadStream.on("error", reject);
    uploadStream.end(buffer);
  });
}

const NAVY = "#0B1428";
const NAVY_DEEP = "#182543";
const RED = "#E63746";
const RED_DARK = "#CC1928";

function slugify(input) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
}

function escapeXml(input) {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function buildCoverSvg({ eyebrow, category, iconSvg }) {
  const safeEyebrow = escapeXml(eyebrow);
  const safeCategory = escapeXml(category);
  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${NAVY}"/>
      <stop offset="100%" stop-color="${NAVY_DEEP}"/>
    </linearGradient>
    <linearGradient id="coral" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${RED}"/>
      <stop offset="100%" stop-color="${RED_DARK}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <circle cx="1180" cy="20" r="360" fill="${RED}" opacity="0.05"/>
  <circle cx="20" cy="610" r="240" fill="${RED}" opacity="0.05"/>
  ${iconSvg}
  <text x="80" y="500" font-family="Consolas, monospace" font-size="20" letter-spacing="3" fill="${RED}" opacity="0.9">${safeEyebrow}</text>
  <rect x="80" y="518" width="64" height="3" fill="url(#coral)"/>
  <text x="80" y="560" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="34" fill="#ffffff">${safeCategory}</text>
  <text x="80" y="70" font-family="Consolas, monospace" font-size="18" letter-spacing="2" fill="#ffffff" opacity="0.45">MAITRII INFOTECH</text>
</svg>`;
}

// Dashed route line, a coral pin at the destination, and a small truck glyph
// mid-route — centered near (900, 280), ~260px footprint.
const ICON_GPS_ROUTE = `
  <path d="M770 400 C 820 320, 860 420, 900 340 S 980 260, 1020 200"
        fill="none" stroke="#ffffff" stroke-width="4" stroke-dasharray="10 10" opacity="0.5"/>
  <circle cx="770" cy="400" r="9" fill="#ffffff" opacity="0.7"/>
  <g transform="translate(878,318) rotate(-24)">
    <rect x="-26" y="-14" width="52" height="28" rx="5" fill="url(#coral)"/>
    <rect x="10" y="-8" width="16" height="18" rx="3" fill="${NAVY}"/>
    <circle cx="-14" cy="16" r="7" fill="${NAVY_DEEP}" stroke="#ffffff" stroke-width="2"/>
    <circle cx="14" cy="16" r="7" fill="${NAVY_DEEP}" stroke="#ffffff" stroke-width="2"/>
  </g>
  <path d="M1020 130 C 990 130 966 154 966 184 C 966 224 1020 270 1020 270 C 1020 270 1074 224 1074 184 C 1074 154 1050 130 1020 130 Z"
        fill="url(#coral)"/>
  <circle cx="1020" cy="184" r="20" fill="${NAVY}"/>`;

const POST = {
  title: "Real-Time GPS Fleet Tracking: The Architecture Behind a Live Dispatch Dashboard",
  excerpt:
    "How a dispatcher sees a truck move on screen within a second of it moving on the road — the WebSocket architecture, data-volume tradeoffs, and offline-vehicle handling behind our Fleet & Logistics TMS.",
  category: "Logistics Tech",
  tags: ["fleet tracking", "real-time systems", "websockets", "logistics software"],
  keywords: [
    "real-time gps fleet tracking",
    "live fleet tracking architecture",
    "websocket vs polling fleet tracking",
    "transportation management system software",
  ],
  eyebrow: "LOGISTICS TECH · REAL-TIME",
  icon: ICON_GPS_ROUTE,
  authorName: "Vishvajeet Shukla",
  authorEmail: "vishvajeet.shukla@maitriiinfotech.com",
  authorDesignation: "AI & Automation Architect",
  authorLinkedin: "https://www.linkedin.com/in/vishvajeet-shukla/",
  content: `
    <p>Our Fleet & Logistics TMS runs live GPS tracking across admin and client portals — dispatch workflows, billing, and ledger reconciliation, all built on a real-time visibility layer that has to hold up with dozens of vehicles updating position every few seconds. The interesting engineering problems here aren't in drawing a truck icon on a map. They're in what happens between the vehicle and that icon.</p>

    <h2>Why polling was never on the table</h2>
    <p>The obvious naive approach — the browser polls an endpoint every few seconds for the latest positions — breaks down fast. Poll too slowly and dispatch is looking at stale positions during exactly the moments that matter, a driver taking a wrong turn or a delivery running late. Poll too fast and you're hammering the database with redundant reads most of which return unchanged data. We built on Socket.IO instead: the server pushes a position update the moment it lands, and the client never asks for something that hasn't changed.</p>

    <h2>The real bottleneck isn't the socket — it's the write path</h2>
    <p>Once push-based updates are in place, the actual constraint shows up on the ingestion side. A fleet of GPS-telematics-equipped vehicles reporting every few seconds means a steady stream of writes, and a dispatch dashboard that re-renders a full vehicle list on every single point is wasted work — most position deltas are small enough that the visible marker barely needs to move. We batch and diff updates before they reach the client: only positions that changed meaningfully since the last broadcast go out, which keeps both the socket payload and the client-side re-render cheap even as the fleet count grows.</p>

    <h2>Handling a vehicle that goes offline</h2>
    <p>Every real fleet system eventually has a vehicle in a signal dead zone, or a device that loses power. The failure mode that actually matters isn't the gap itself — it's how the dashboard represents it. A marker that silently freezes in its last known position looks identical to a vehicle that's simply parked, and a dispatcher has no way to tell the difference without checking manually. We track a last-update timestamp per vehicle and surface staleness explicitly once it crosses a threshold — the marker visibly ages instead of quietly lying about where the truck currently is.</p>

    <h2>PWA, because dispatch doesn't happen at a desk</h2>
    <p>Dispatchers and drivers aren't reliably at a desktop, so the client is built as a PWA — installable, works with an intermittent connection, and doesn't force a native app store release cycle for every fix. The tradeoff against a native app is real (deeper background-location APIs, more battery-efficient tracking on the device side), but for a dispatch-and-visibility tool, the deployment simplicity and cross-device reach won out.</p>

    <h2>What "real-time" actually has to mean</h2>
    <p>"Real-time fleet tracking" gets used loosely in vendor pitches. The version that actually matters operationally is: a dispatcher never has to ask "is this position current," because staleness is visible, not implied. That's a harder bar than just wiring up a WebSocket and calling it done — it's the difference between a dashboard that looks real-time in a demo and one dispatchers actually trust to make a call on.</p>

    <blockquote>The socket connection is the easy 20% of a real-time fleet dashboard. Data-volume shaping, staleness handling, and honest degradation are the 80% that decide whether dispatch trusts what's on screen.</blockquote>
    <p>If you're evaluating a TMS or building fleet visibility in-house, ask specifically how it handles a vehicle that's gone quiet — that answer tells you more about the system's real-time claims than any latency number on a spec sheet.</p>
  `.trim(),
};

const MaitriiBlogPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    coverImage: { type: String, default: "" },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    seoTitle: { type: String, default: "" },
    seoDescription: { type: String, default: "" },
    category: { type: String, default: "" },
    tags: { type: [String], default: [] },
    keywords: { type: [String], default: [] },
    authorName: { type: String, default: "Maitrii Infotech" },
    authorEmail: { type: String, default: "" },
    authorDesignation: { type: String, default: "" },
    authorLinkedin: { type: String, default: "" },
    authorX: { type: String, default: "" },
    publishedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

const MaitriiBlogPost =
  mongoose.models.MaitriiBlogPost || mongoose.model("MaitriiBlogPost", MaitriiBlogPostSchema);

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI not set — run with: node --env-file=.env.local scripts/seed-fleet-blog-post.mjs");

  await mongoose.connect(uri);
  const bucket = new GridFSBucket(mongoose.connection.db, { bucketName: "blogCovers" });

  const slug = slugify(POST.title);
  const existing = await MaitriiBlogPost.findOne({ slug }).lean();
  if (existing) {
    console.log(`Skipped (slug exists): ${slug}`);
    await mongoose.disconnect();
    return;
  }

  const svg = buildCoverSvg({ eyebrow: POST.eyebrow, category: POST.category, iconSvg: POST.icon });
  const pngBuffer = await sharp(Buffer.from(svg)).png().toBuffer();
  const fileId = await uploadToGridFs(bucket, `${slug}.png`, pngBuffer, "image/png");
  const coverImage = `/api/blog/covers/${fileId}`;

  const created = await MaitriiBlogPost.create({
    title: POST.title,
    slug,
    excerpt: POST.excerpt,
    content: POST.content,
    coverImage,
    status: "published",
    publishedAt: new Date(),
    seoTitle: POST.title,
    seoDescription: POST.excerpt,
    category: POST.category,
    tags: POST.tags,
    keywords: POST.keywords,
    authorName: POST.authorName,
    authorEmail: POST.authorEmail,
    authorDesignation: POST.authorDesignation,
    authorLinkedin: POST.authorLinkedin,
  });

  console.log(`Created: /blog/${created.slug}  (cover: ${coverImage})`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
