// One-off / rerunnable seed script — creates 2 sample published blog posts
// with a randomly-picked cover image from public/images/{hero,work-items}.
// Run: node --env-file=.env.local scripts/seed-blog-posts.mjs
import mongoose from "mongoose";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, "..", "public");

function slugify(input) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100);
}

function pickRandomImages(count) {
  const pools = ["images/hero", "images/work-items"];
  const files = pools.flatMap((rel) =>
    fs
      .readdirSync(path.join(PUBLIC_DIR, rel))
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .map((f) => `/${rel}/${f}`)
  );

  const picked = [];
  const pool = [...files];
  for (let i = 0; i < count && pool.length > 0; i++) {
    const idx = Math.floor(Math.random() * pool.length);
    picked.push(pool.splice(idx, 1)[0]);
  }
  return picked;
}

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

const POSTS = [
  {
    title: "5 Signs Your Business Needs Custom Software (Not Off-the-Shelf)",
    excerpt:
      "Off-the-shelf tools are great — until they aren't. Here's how to tell when it's time to build something that actually fits how your business runs.",
    category: "Business",
    tags: ["custom software", "business automation"],
    keywords: ["custom software development", "business automation", "when to build custom software"],
    content: `
      <p>Most businesses start with off-the-shelf tools — spreadsheets, generic CRMs, a handful of SaaS subscriptions duct-taped together. It works, until it doesn't.</p>
      <h2>1. You're paying for features you don't use</h2>
      <p>Generic software is built for the widest possible audience, which means most of it doesn't apply to you. You're subsidizing features for someone else's workflow.</p>
      <h2>2. Your team has built a spreadsheet Frankenstein</h2>
      <p>If "the real system" is a shared spreadsheet nobody fully trusts, that's usually the clearest signal that a purpose-built tool would pay for itself in the first quarter.</p>
      <h2>3. Integrations keep breaking</h2>
      <p>Stitching five tools together with Zapier-style glue is fine at small scale. Past a certain size, the glue becomes the most fragile part of the operation.</p>
      <h2>4. Growth is capped by manual work</h2>
      <p>If scaling the business means hiring more people to do the same repetitive task, that's a software problem, not a headcount problem.</p>
      <h2>5. Your data lives in five different places</h2>
      <p>When nobody can answer "what's our real number" without cross-referencing three tools, it's a sign the underlying systems were never designed to work together.</p>
      <blockquote>Custom software isn't about building everything from scratch — it's about building the 20% that's actually specific to how you operate.</blockquote>
      <p>If any of this sounds familiar, it's worth a conversation before the workaround becomes permanent.</p>
    `.trim(),
  },
  {
    title: "Why We Moved to Next.js App Router in 2026",
    excerpt:
      "A look at what changed when we standardized on the App Router for client projects — and the tradeoffs that came with it.",
    category: "Engineering",
    tags: ["nextjs", "engineering", "web development"],
    keywords: ["next.js app router", "react server components", "nextjs migration"],
    content: `
      <p>Every new client project we ship now starts on the Next.js App Router. That wasn't always the default — here's what changed our mind.</p>
      <h2>Server Components cut real weight</h2>
      <p>Pages that used to ship a client-side data-fetching waterfall now resolve on the server before the HTML ever reaches the browser. For content-heavy marketing sites, that's a meaningful First Contentful Paint win.</p>
      <h2>Colocated data fetching</h2>
      <p>Fetching data next to the component that renders it, without a separate API layer for every page, removes a whole category of boilerplate we used to write by hand.</p>
      <h2>The tradeoffs</h2>
      <p>It's not free. The client/server boundary takes discipline to get right, and some third-party libraries still assume a client-only world. We've hit a few of those walls.</p>
      <blockquote>The App Router rewards architecture discipline — and punishes treating every component like a client component out of habit.</blockquote>
      <p>Net result: fewer moving parts for content-driven pages, and a clearer mental model for where state actually needs to live.</p>
    `.trim(),
  },
];

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI not set — run with: node --env-file=.env.local scripts/seed-blog-posts.mjs");

  await mongoose.connect(uri);

  const images = pickRandomImages(POSTS.length);

  for (let i = 0; i < POSTS.length; i++) {
    const post = POSTS[i];
    const slug = slugify(post.title);
    const coverImage = images[i] || "";

    const existing = await MaitriiBlogPost.findOne({ slug }).lean();
    if (existing) {
      console.log(`Skipped (slug exists): ${slug}`);
      continue;
    }

    const created = await MaitriiBlogPost.create({
      ...post,
      slug,
      coverImage,
      status: "published",
      publishedAt: new Date(),
      seoTitle: post.title,
      seoDescription: post.excerpt,
    });

    console.log(`Created: /blog/${created.slug}  (cover: ${coverImage})`);
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
