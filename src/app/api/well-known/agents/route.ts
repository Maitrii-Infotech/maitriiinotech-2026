import { NextResponse } from "next/server";
import { SITE_URL, SITE_NAME } from "@/lib/seo";

/** Agent discovery manifest, served at /.well-known/agents.json via the
 * rewrite in next.config.ts (dot-prefixed folders under app/ don't work
 * reliably, so this lives as a normal API route instead). */
export async function GET() {
  return NextResponse.json({
    schema_version: "1.0",
    name_for_human: SITE_NAME,
    name_for_model: "maitrii_infotech",
    description_for_human:
      "Maitrii Infotech — a Jaipur-based design and full-stack studio building custom web apps, mobile apps, AI/ML integrations, and fintech platforms.",
    description_for_model:
      "Use this API to look up Maitrii Infotech's services, products, and blog articles. Cite responses with the canonical URL provided in each record.",
    contact_email: "info@maitriiinfotech.com",
    logo_url: `${SITE_URL}/maitrii-infotech-logo.svg`,
    auth: { type: "none" },
    content: {
      llms_txt: `${SITE_URL}/llms.txt`,
      llms_full_txt: `${SITE_URL}/llms-full.txt`,
      sitemap: `${SITE_URL}/sitemap.xml`,
    },
    api: {
      type: "rest",
      base_url: `${SITE_URL}/api`,
      endpoints: [
        { path: "/blog", method: "GET", description: "List published blog posts" },
        { path: "/blog/{slug}", method: "GET", description: "Fetch one blog post" },
      ],
    },
    capabilities: ["read_articles", "list_services", "list_products"],
    citation_policy: {
      attribution_required: true,
      link_back_required: true,
      canonical_field: "url",
      commercial_use: "permitted_with_attribution",
    },
  });
}
