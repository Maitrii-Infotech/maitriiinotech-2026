export const SITE_URL = "https://www.maitriiinfotech.com";
export const SITE_NAME = "Maitrii Infotech";

export const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: "Maitrii Infotech Pvt. Ltd.",
  url: SITE_URL,
  logo: `${SITE_URL}/maitrii-infotech-logo.svg`,
  image: `${SITE_URL}/maitrii-infotech-logo.svg`,
  email: "utkarsh@maitriiinfotech.com",
  telephone: "+91-77920-77777",
  address: {
    "@type": "PostalAddress",
    streetAddress: "11/70 Madhyam Marg, Mansarovar",
    addressLocality: "Jaipur",
    addressRegion: "Rajasthan",
    postalCode: "302020",
    addressCountry: "IN",
  },
  sameAs: [
    "https://x.com/maitriiinfotech",
    "https://www.instagram.com/maitrii_infotech/",
    "https://www.linkedin.com/company/maitrii-infotech-solutions-private-limited/",
  ],
};

export const WEBSITE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

/** One Person node per team member. `linkedin` is dropped from `sameAs` when
 * it's the "#" placeholder used for members without a real profile link yet —
 * a fake URL there would be worse for SEO than omitting the field. */
export function buildTeamJsonLd(
  members: Array<{
    name: string;
    role: string;
    email?: string;
    linkedin?: string;
    profileUrl?: string;
  }>
) {
  return {
    "@context": "https://schema.org",
    "@graph": members.map((m) => ({
      "@type": "Person",
      name: m.name,
      jobTitle: m.role,
      worksFor: { "@id": `${SITE_URL}/#organization` },
      ...(m.email ? { email: m.email } : {}),
      ...(m.profileUrl ? { url: `${SITE_URL}${m.profileUrl}` } : {}),
      ...(m.linkedin && m.linkedin !== "#" ? { sameAs: [m.linkedin] } : {}),
    })),
  };
}

export function buildBlogPostingJsonLd(post: {
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string;
  authorName: string;
  authorLinkedin: string;
  authorX: string;
  authorDesignation: string;
  publishedAt: string | null;
  updatedAt: string | null;
}) {
  const url = `${SITE_URL}/blog/${post.slug}`;

  // A real byline (not the generic org fallback) gets a proper E-E-A-T
  // Person entry — jobTitle + social profiles improve AI/search citation trust.
  const isPersonByline = post.authorName && post.authorName !== SITE_NAME;
  const sameAs = [post.authorLinkedin, post.authorX].filter(Boolean);
  const author = isPersonByline
    ? {
        "@type": "Person",
        name: post.authorName,
        ...(post.authorDesignation ? { jobTitle: post.authorDesignation } : {}),
        worksFor: { "@id": `${SITE_URL}/#organization` },
        ...(sameAs.length > 0 ? { sameAs } : {}),
      }
    : { "@type": "Organization", "@id": `${SITE_URL}/#organization` };

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    headline: post.title,
    description: post.excerpt,
    image: post.coverImage ? [`${SITE_URL}${post.coverImage}`] : undefined,
    datePublished: post.publishedAt || post.updatedAt || undefined,
    dateModified: post.updatedAt || post.publishedAt || undefined,
    author,
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}
