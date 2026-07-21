import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Admin/auth surfaces and internal APIs stay out of every crawler's way;
// the public blog JSON API and AI-agent discovery files stay explicitly
// open even under the wildcard rule.
const DISALLOW = ["/admin", "/admin/", "/api/admin", "/api/admin/"];
const ALLOW_EXTRA = ["/api/blog", "/api/blog/", "/llms.txt", "/llms-full.txt", "/.well-known/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: ["/", ...ALLOW_EXTRA], disallow: DISALLOW },

      // major search engines
      { userAgent: "Googlebot", allow: ["/", ...ALLOW_EXTRA], disallow: DISALLOW },
      { userAgent: "Googlebot-Image", allow: "/" },
      { userAgent: "bingbot", allow: ["/", ...ALLOW_EXTRA], disallow: DISALLOW },
      { userAgent: "Yandex", allow: ["/", ...ALLOW_EXTRA], disallow: DISALLOW, crawlDelay: 2 },
      { userAgent: "DuckDuckBot", allow: "/" },
      { userAgent: "Baiduspider", allow: ["/", ...ALLOW_EXTRA], disallow: DISALLOW },
      { userAgent: "Yeti", allow: "/" },
      { userAgent: "Applebot", allow: "/" },

      // AI answer/generative engines — allowed on purpose so the site can be
      // cited (GEO/AIO/AEO); flip to disallow if that ever changes.
      { userAgent: "GPTBot", allow: ["/", ...ALLOW_EXTRA], disallow: DISALLOW },
      { userAgent: "ChatGPT-User", allow: ["/", ...ALLOW_EXTRA], disallow: DISALLOW },
      { userAgent: "OAI-SearchBot", allow: ["/", ...ALLOW_EXTRA], disallow: DISALLOW },
      { userAgent: "PerplexityBot", allow: ["/", ...ALLOW_EXTRA], disallow: DISALLOW },
      { userAgent: "Perplexity-User", allow: ["/", ...ALLOW_EXTRA], disallow: DISALLOW },
      { userAgent: "anthropic-ai", allow: ["/", ...ALLOW_EXTRA], disallow: DISALLOW },
      { userAgent: "Claude-Web", allow: ["/", ...ALLOW_EXTRA], disallow: DISALLOW },
      { userAgent: "ClaudeBot", allow: ["/", ...ALLOW_EXTRA], disallow: DISALLOW },
      { userAgent: "Claude-SearchBot", allow: ["/", ...ALLOW_EXTRA], disallow: DISALLOW },
      { userAgent: "Google-Extended", allow: ["/", ...ALLOW_EXTRA], disallow: DISALLOW },
      { userAgent: "Amazonbot", allow: ["/", ...ALLOW_EXTRA], disallow: DISALLOW },

      // low-value scrapers with no citation/search benefit
      { userAgent: "CCBot", disallow: "/" },
      { userAgent: "Bytespider", disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
