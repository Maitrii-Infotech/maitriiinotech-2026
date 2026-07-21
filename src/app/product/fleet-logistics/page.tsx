import type { Metadata } from "next";
import FleetLogisticsNavbar from "./FleetLogisticsNavbar";
import FleetExperience from "./FleetExperience";
import "./fleet-logistics.css";

export const metadata: Metadata = {
  title: "Fleet & Logistics | Maitrii Infotech",
  description:
    "Real-time fleet intelligence — live GPS tracking, route optimization, and maintenance management for fleet operators.",
  alternates: { canonical: "/product/fleet-logistics" },
};

export default function FleetLogisticsPage() {
  return (
    <div className="page fl-scope">
      <FleetLogisticsNavbar />
      <FleetExperience />
    </div>
  );
}
