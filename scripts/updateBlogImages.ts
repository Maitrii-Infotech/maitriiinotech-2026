import { dbConnect } from "../src/lib/mongodb";
import MaitriiBlogPost from "../src/models/MaitriiBlogPost";

async function updateImages() {
  await dbConnect();

  const res1 = await MaitriiBlogPost.updateOne(
    { slug: "top-5-ai-development-companies-in-jaipur-2026-guide" },
    { $set: { coverImage: "/images/blog/blog_ai_jaipur.png", category: "AI & ML" } }
  );

  const res2 = await MaitriiBlogPost.updateOne(
    { slug: "5-signs-your-business-needs-custom-software-not-off-the-shelf" },
    { $set: { coverImage: "/images/blog/blog_custom_software.png" } }
  );

  const res3 = await MaitriiBlogPost.updateOne(
    { slug: "why-we-moved-to-next-js-app-router-in-2026" },
    { $set: { coverImage: "/images/blog/blog_nextjs_router.png" } }
  );

  console.log("Updated blog cover images in DB:", { res1, res2, res3 });
  process.exit(0);
}

updateImages().catch((err) => {
  console.error("Failed to update blog images:", err);
  process.exit(1);
});
