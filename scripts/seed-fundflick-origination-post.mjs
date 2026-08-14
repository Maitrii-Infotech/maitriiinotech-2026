// Seeds 1 more long-form, original blog post with a brand-themed cover image.
// Same pattern as seed-fleet-blog-post.mjs: navy-gradient SVG canvas + hand-drawn
// coral icon, rasterized to PNG via sharp, uploaded straight to MongoDB GridFS
// (bucket "blogCovers", served via /api/blog/covers/[id]) — never written to
// public/, live the moment this script finishes.
// Grounded in FundFlick (fundflick.in) — our own lending-ops SaaS, already
// listed in src/data/portfolio.ts. Loan origination / eKYC / bureau-fetch /
// SLA task-routing facts pulled from the live product site (fundflick.in).
// Run: node --env-file=.env.local scripts/seed-fundflick-origination-post.mjs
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

// A loan-application document with a coral checkmark and speed lines trailing
// off it (fast, automated approval) — centered near (900, 280), ~260px footprint.
const ICON_FAST_APPROVAL = `
  <rect x="820" y="150" width="160" height="200" rx="10" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.55"/>
  <line x1="845" y1="195" x2="955" y2="195" stroke="#ffffff" stroke-width="4" opacity="0.35"/>
  <line x1="845" y1="220" x2="955" y2="220" stroke="#ffffff" stroke-width="4" opacity="0.35"/>
  <line x1="845" y1="245" x2="920" y2="245" stroke="#ffffff" stroke-width="4" opacity="0.35"/>
  <circle cx="985" cy="300" r="46" fill="url(#coral)"/>
  <path d="M965 300 L980 316 L1008 284" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M760 190 L800 190" stroke="${RED}" stroke-width="4" opacity="0.6"/>
  <path d="M745 220 L800 220" stroke="${RED}" stroke-width="4" opacity="0.4"/>
  <path d="M755 250 L800 250" stroke="${RED}" stroke-width="4" opacity="0.25"/>`;

const POST = {
  title: "Automating Loan Origination: How We Cut Approval Time From Days to Minutes",
  excerpt:
    "Instant eKYC, bureau fetch, and SLA-driven task routing — the engineering behind turning a multi-day loan approval process into a 4-5 minute one on FundFlick, our own lending-ops SaaS.",
  category: "Fintech & Payments",
  tags: ["loan origination system", "fintech engineering", "ekyc automation", "lending saas"],
  keywords: [
    "loan origination automation",
    "ekyc bureau fetch integration",
    "how to speed up loan approval process",
    "lending operations software",
  ],
  eyebrow: "FINTECH · LOAN ORIGINATION",
  icon: ICON_FAST_APPROVAL,
  authorName: "Vishvajeet Shukla",
  authorEmail: "vishvajeet.shukla@maitriiinfotech.com",
  authorDesignation: "AI & Automation Architect",
  authorLinkedin: "https://www.linkedin.com/in/vishvajeet-shukla/",
  content: `
    <p>FundFlick (<a href="https://fundflick.in">fundflick.in</a>) is our own lending operations SaaS, and its Loan Origination System is the module where speed matters most — it's the first thing a borrower experiences, and the slowest legacy process it replaces. A simple application that used to take days now clears in 4-5 minutes. Here's what actually had to change to get there.</p>

    <h2>The old bottleneck was never the credit decision</h2>
    <p>Most lending teams assume the slow part of origination is underwriting judgment. In practice, the real time sink is almost always upstream of that: collecting documents, manually keying identity details, and waiting on a bureau report that someone has to request, download, and read. The credit decision itself, once the data is actually in front of an underwriter in a usable form, is often the fastest step in the whole flow.</p>

    <h2>Instant eKYC and bureau fetch, wired at the API layer</h2>
    <p>The fix is removing the manual data-collection step entirely, not making it faster for a human to do. eKYC and credit bureau fetch happen as direct API calls the moment an application is submitted — identity is verified and a bureau report is pulled automatically, before an underwriter ever opens the file. That's the single change that accounts for most of the time saved: a process that used to be "submit, then wait for someone to manually chase two separate external checks" becomes "submit, and both checks are already back by the time anyone looks at it."</p>

    <h2>SLA-driven task routing, not a shared inbox</h2>
    <p>Speed at the integration layer doesn't help if the application then sits in a generic queue. FundFlick's task management runs on Kanban boards with auto-allocation rules and SLA tracking — a submitted application is routed to the right underwriter automatically, and it carries a visible deadline instead of quietly aging in a shared inbox. The auto-allocation logic is doing real work here: without it, "instant eKYC and bureau fetch" just moves the bottleneck three steps downstream to whoever happens to check the queue next.</p>

    <h2>Multi-tenant, but the SLA clock is per-lender</h2>
    <p>Because FundFlick serves multiple lending businesses on one multi-tenant platform, SLA rules aren't a single global setting — each tenant configures its own approval thresholds and routing rules against its own risk appetite and staffing. A rule engine that only supported one global SLA configuration would force every lender on the platform into the same operational tempo, which doesn't match how different lending businesses actually run.</p>

    <h2>Where automation stops and a human has to decide</h2>
    <p>Not every application is eligible for the fast path. Simple, clean applications — clear eKYC match, clean bureau report, within standard product parameters — are the ones that clear in minutes. Anything with a flag (identity mismatch, adverse bureau signal, an amount outside standard parameters) routes to manual underwriting instead of getting forced through an automated decision it shouldn't make. The speed number only means something because it's honest about which applications qualify for it.</p>

    <blockquote>The 4-5 minute number isn't a demo trick. It's what's left over once you remove the two things that were never actually adding underwriting value — manual document handling and unrouted queue time — and leave the credit decision to happen exactly as carefully as before.</blockquote>
    <p>If you're evaluating a loan origination system, ask specifically what happens to an application that doesn't qualify for the fast path — a vendor's honest answer to that question tells you more about the system's real design than any average-approval-time number on its own.</p>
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
  if (!uri) throw new Error("MONGODB_URI not set — run with: node --env-file=.env.local scripts/seed-fundflick-origination-post.mjs");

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
