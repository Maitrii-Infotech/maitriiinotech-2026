// One-off: repoints the 6 IT-blog posts (seed-it-blog-posts.mjs) to a single
// real byline — Vishvajeet Shukla — with his verified LinkedIn from
// vishvajeetshukla.in. No Twitter/X was found on that site, so authorX is
// left blank rather than invented.
// Run: node --env-file=.env.local scripts/update-blog-authors.mjs
import mongoose from "mongoose";

const SLUGS = [
  "api-security-checklist-10-things-we-verify-before-every-production-launch",
  "multi-tenant-saas-architecture-how-we-design-data-isolation-that-scales",
  "ai-isn-t-magic-a-practical-framework-for-deciding-what-to-automate",
  "from-idea-to-mvp-what-actually-happens-in-the-first-30-days-of-a-software-project",
  "why-payment-gateway-integration-fails-and-how-to-get-it-right-the-first-time",
  "facial-recognition-attendance-vs-biometric-what-we-learned-building-an-hrms",
];

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI not set — run with: node --env-file=.env.local scripts/update-blog-authors.mjs");

  await mongoose.connect(uri);

  const result = await mongoose.connection.collection("maitriiblogposts").updateMany(
    { slug: { $in: SLUGS } },
    {
      $set: {
        authorName: "Vishvajeet Shukla",
        authorEmail: "vishvajeet.shukla@maitriiinfotech.com",
        authorDesignation: "AI & Automation Architect",
        authorLinkedin: "https://www.linkedin.com/in/vishvajeet-shukla/",
        authorX: "",
      },
    }
  );

  console.log(`Matched: ${result.matchedCount}, Modified: ${result.modifiedCount}`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
