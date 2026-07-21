import { SITE_URL, SITE_NAME } from "@/lib/seo";
import { SERVICES } from "@/data/services";
import { PRODUCTS } from "@/data/products";
import { getPublishedPosts } from "@/lib/blog";

export const revalidate = 3600;

/** Markdown site index for AI agents (ChatGPT, Perplexity, Claude) — the
 * Jeremy Howard llms.txt convention. Read on visit, no auth required. */
export async function GET() {
  const posts = await getPublishedPosts();

  const md = `# ${SITE_NAME}

> Jaipur-based design and full-stack studio building custom web apps, mobile apps, AI/ML integrations, and fintech platforms for startups and enterprises. 10+ years IT experience, 50+ projects delivered.

## Core pages

- [Home](${SITE_URL}/): Overview of Maitrii Infotech
- [About](${SITE_URL}/about): Mission, vision, values, and leadership team
- [Services](${SITE_URL}/services): Full IT service catalog
- [Products](${SITE_URL}/product): Software products built and run by Maitrii Infotech
- [Portfolio](${SITE_URL}/portfolio): Case studies across web, mobile, and AI
- [Team](${SITE_URL}/team): The people behind the studio
- [Careers](${SITE_URL}/careers): Open roles
- [Contact](${SITE_URL}/contact): Get in touch
- [Do I Need AI?](${SITE_URL}/do-i-need-ai): AI development services and use cases

## Services

${SERVICES.map((s) => `- [${s.title}](${SITE_URL}/services/${s.slug}): ${s.description}`).join("\n")}

## Products (case studies)

${PRODUCTS.map((p) => `- [${p.name}](${SITE_URL}/product/${p.slug}): ${p.summary}`).join("\n")}
- [LeafSense AI](${SITE_URL}/product/leafsense): Plant-disease diagnosis system — custom YOLOv8 detector + vision-LLM cross-validation, production ML pipeline

## Blog posts

${posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}): ${p.excerpt}`).join("\n")}

## Optional

- [Full content dump](${SITE_URL}/llms-full.txt)
- [Blog JSON API](${SITE_URL}/api/blog)
- [Sitemap](${SITE_URL}/sitemap.xml)
- [Agent discovery manifest](${SITE_URL}/.well-known/agents.json)
`;

  return new Response(md, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
