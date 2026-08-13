// Moves the 6 IT-blog cover PNGs (public/blog-covers/*.png) into MongoDB
// GridFS (bucket "blogCovers") — same bucket the admin "Replace image"
// upload flow now writes to (/api/admin/blog/upload with type=cover),
// served publicly via /api/blog/covers/[id]. Fixes the root problem from
// before: a static file in public/ only reaches production if someone
// remembers to `git add` + push it; a GridFS file is live in Mongo the
// moment this script finishes, no deploy required.
// Run: node --env-file=.env.local scripts/migrate-covers-to-db.mjs
import mongoose from "mongoose";
import { GridFSBucket } from "mongodb";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const COVERS_DIR = path.join(__dirname, "..", "public", "blog-covers");

const SLUGS = [
  "api-security-checklist-10-things-we-verify-before-every-production-launch",
  "multi-tenant-saas-architecture-how-we-design-data-isolation-that-scales",
  "ai-isn-t-magic-a-practical-framework-for-deciding-what-to-automate",
  "from-idea-to-mvp-what-actually-happens-in-the-first-30-days-of-a-software-project",
  "why-payment-gateway-integration-fails-and-how-to-get-it-right-the-first-time",
  "facial-recognition-attendance-vs-biometric-what-we-learned-building-an-hrms",
];

const MaitriiBlogPostSchema = new mongoose.Schema({ coverImage: String }, { strict: false });
const MaitriiBlogPost =
  mongoose.models.MaitriiBlogPost || mongoose.model("MaitriiBlogPost", MaitriiBlogPostSchema);

function uploadToGridFs(bucket, filename, buffer, contentType) {
  return new Promise((resolve, reject) => {
    const uploadStream = bucket.openUploadStream(filename, { metadata: { contentType } });
    uploadStream.on("finish", () => resolve(uploadStream.id));
    uploadStream.on("error", reject);
    uploadStream.end(buffer);
  });
}

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI not set — run with: node --env-file=.env.local scripts/migrate-covers-to-db.mjs");

  await mongoose.connect(uri);
  const bucket = new GridFSBucket(mongoose.connection.db, { bucketName: "blogCovers" });

  for (const slug of SLUGS) {
    const filePath = path.join(COVERS_DIR, `${slug}.png`);
    if (!fs.existsSync(filePath)) {
      console.log(`Skipped (file missing): ${slug}`);
      continue;
    }

    const data = fs.readFileSync(filePath);
    const fileId = await uploadToGridFs(bucket, `${slug}.png`, data, "image/png");

    const newCoverImage = `/api/blog/covers/${fileId}`;
    const result = await MaitriiBlogPost.updateOne({ slug }, { $set: { coverImage: newCoverImage } });

    console.log(
      `${slug} -> ${newCoverImage}  (matched: ${result.matchedCount}, modified: ${result.modifiedCount})`
    );
  }

  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
