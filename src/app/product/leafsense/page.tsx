import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";
import LeafSenseExperience from "./LeafSenseExperience";

const PAGE_URL = `${SITE_URL}/product/leafsense`;
const TITLE =
  "LeafSense AI — Custom YOLOv8 + GPT-4o Plant Diagnosis | Maitrii Infotech";
const DESCRIPTION =
  "Case study: LeafSense AI, a production plant-disease diagnosis app built by Maitrii Infotech — a custom-trained YOLOv8 detector, GPT-4o cross-validation, a fuzzy product-matching engine, and a FastAPI backend.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/product/leafsense" },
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

const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": `${PAGE_URL}#app`,
      name: "LeafSense AI",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Android, iOS",
      description:
        "AI plant-disease diagnosis app: a custom-trained YOLOv8 detector gatekeeps for 10 Indian houseplant species, GPT-4o independently cross-validates the diagnosis, and a two-phase fuzzy-matching engine recommends treatment products.",
      url: PAGE_URL,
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

export default function LeafSensePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <LeafSenseExperience />
    </>
  );
}
