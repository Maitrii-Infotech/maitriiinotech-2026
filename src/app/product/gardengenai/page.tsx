import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";
import GardenGenaiExperience from "./GardenGenaiExperience";

const PAGE_URL = `${SITE_URL}/product/gardengenai`;
const TITLE = "Garden Genie AI — Custom YOLOv8 + GPT-4o Plant Diagnosis | Maitrii Infotech";
const DESCRIPTION =
  "Case study: Garden Genie AI, a production plant-disease diagnosis app built by Maitrii Infotech — a custom-trained YOLOv8 detector, GPT-4o cross-validation, a fuzzy product-matching engine, and a FastAPI backend, live on Google Play.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/product/gardengenai" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

// SoftwareApplication (the shipped product) + a CreativeWork wrapper for this
// case-study page itself — gives AI answer engines a concrete, citable
// description of what the system actually is instead of just page copy.
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${PAGE_URL}#app`,
      name: "Garden Genie AI",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Android, iOS",
      description:
        "AI plant-disease diagnosis app: a custom-trained YOLOv8 detector gatekeeps for 10 Indian houseplant species, GPT-4o independently cross-validates the diagnosis, and a two-phase fuzzy-matching engine recommends treatment products.",
      url: "https://play.google.com/store/apps/details?id=com.gardengenie.app",
      publisher: { "@id": `${SITE_URL}/#organization` },
      softwareVersion: "4.2.0",
    },
    {
      "@type": "TechArticle",
      "@id": `${PAGE_URL}#article`,
      mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
      headline: "Five layers of custom ML between a photo and a diagnosis",
      description: DESCRIPTION,
      about: { "@id": `${PAGE_URL}#app` },
      author: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function GardenGenaiPage() {
  return (
    <>
      {/* Inline (not next/script) so JS-less crawlers/AI agents still see it. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <GardenGenaiExperience />
    </>
  );
}
