import type { Metadata } from "next";
import FleetLogisticsNavbar from "./FleetLogisticsNavbar";
import FleetExperience from "./FleetExperience";
import "./fleet-logistics.css";
import { SITE_URL, SITE_NAME } from "@/lib/seo";

const TITLE = "Fleet & Logistics | Maitrii Infotech";
const DESCRIPTION =
  "Real-time fleet intelligence — live GPS tracking, route optimization, and maintenance management for fleet operators.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/product/fleet-logistics" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_URL}/product/fleet-logistics`,
    siteName: SITE_NAME,
    images: [{ url: `${SITE_URL}/maitrii-infotech-logo.png` }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function FleetLogisticsPage() {
  return (
    <div className="page fl-scope">
      <FleetLogisticsNavbar />
      <FleetExperience />
    </div>
  );
}
