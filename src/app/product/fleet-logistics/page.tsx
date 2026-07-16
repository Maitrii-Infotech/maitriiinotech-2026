import type { Metadata } from "next";
import ProductDetail from "@/components/ProductDetail";
import TruckJourney from "@/components/TruckJourney";
import FleetLogisticsNavbar from "./FleetLogisticsNavbar";
import { PRODUCTS, getProductBySlug } from "@/data/products";
import "./fleet-logistics.css";

export const metadata: Metadata = {
  title: "Fleet & Logistics | Maitrii Infotech",
  description:
    "Real-time fleet intelligence — live GPS tracking, route optimization, and maintenance management for fleet operators.",
};

const FLEET_FAQ = [
  {
    id: 1,
    question: "Can we track vehicles and consignments in real-time?",
    answer: "Yes, the system integrates with GPS tracking devices and mobile apps to provide real-time location updates, estimated arrival times, and geofencing alerts.",
  },
  {
    id: 2,
    question: "How does route optimization work?",
    answer: "Our intelligent routing algorithms calculate the most efficient paths based on traffic conditions, distance, and delivery priorities, saving fuel and time.",
  },
  {
    id: 3,
    question: "Can we manage driver schedules and vehicle maintenance logs?",
    answer: "Yes, you can schedule driver shifts, track service records for vehicles, set up automated maintenance alerts, and log fuel expenses.",
  },
  {
    id: 4,
    question: "Does it support automated invoice generation?",
    answer: "Absolutely. The billing module auto-calculates costs based on trip distances, weight, or custom pricing tables and generates GST-compliant invoices instantly.",
  },
];

const FLEET_REASONS = [
  {
    title: "Live GPS Tracking",
    desc: "Know where every shipment and truck is located at any moment with real-time location mapping.",
  },
  {
    title: "Smart Optimization",
    desc: "Reduce travel duration and fuel burn by calculating optimized routes on traffic patterns.",
  },
  {
    title: "Maintenance Alerts",
    desc: "Prevent costly vehicle breakdowns with automated scheduling logs and alerts.",
  },
  {
    title: "Instant Billing",
    desc: "Generate itemized digital trip manifests, driver allowances, and invoices automatically.",
  },
];

export default function FleetLogisticsPage() {
  const product = getProductBySlug("fleet-logistics")!;
  const others = PRODUCTS.filter((p) => p.slug !== "fleet-logistics");

  return (
    <div className="page product-detail-page fl-scope">
      <FleetLogisticsNavbar />
      <ProductDetail
        product={product}
        others={others}
        faq={FLEET_FAQ}
        whyEyebrow="( Why Fleet Intelligence )"
        whyTitle={
          <>
            Built for
            <br />
            fleet
            <br />
            operators
          </>
        }
        whySubtitle="An intelligent logistics cockpit designed to optimize trip routing, fuel spend, and driver operations."
        reasons={FLEET_REASONS}
        afterFeatures={<TruckJourney />}
      />
    </div>
  );
}
