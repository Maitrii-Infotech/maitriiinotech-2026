import type { Metadata } from "next";
import ProductDetail from "@/components/ProductDetail";
import { PRODUCTS, getProductBySlug } from "@/data/products";

export const metadata: Metadata = {
  title: "Clinic Management System | Maitrii Infotech",
  description:
    "A doctor, appointment, and patient management platform built to keep clinics and multi-branch practices running smoothly.",
};

const CLINIC_FAQ = [
  {
    id: 1,
    question: "Can I manage patient records and histories securely?",
    answer: "Yes, Clinic Management System provides encrypted patient profiles, medical histories, prescription logs, and secure storage complying with standard data security practices.",
  },
  {
    id: 2,
    question: "Does the platform support multi-branch clinic operations?",
    answer: "Yes, you can track multiple locations, configure branch-specific doctor schedules, and manage centralized billings from a single dashboard.",
  },
  {
    id: 3,
    question: "How does appointment scheduling work for patients?",
    answer: "Patients can book slots online through a customizable portal. The system auto-allocates doctors based on availability, sends SMS/email reminders, and manages queue status in real-time.",
  },
  {
    id: 4,
    question: "Can I generate billing reports and track inventory?",
    answer: "Absolutely. The platform tracks medical inventory, alerts on low-stock items, and generates billing, tax, and revenue reports automatically.",
  },
];

const CLINIC_REASONS = [
  {
    title: "Patient-First Care",
    desc: "Provide smooth online booking, automated text reminders, and hassle-free prescription templates.",
  },
  {
    title: "Multi-Branch Control",
    desc: "Manage schedules, doctor rosters, and centralized billings across multiple locations.",
  },
  {
    title: "Robust Security",
    desc: "Keep medical histories and patient profiles protected with encrypted data vaulting.",
  },
  {
    title: "Audit & Insights",
    desc: "Monitor revenue streams, appointment traffic, and medical stock logs instantly.",
  },
];

export default function ClinicPage() {
  const product = getProductBySlug("clinic")!;
  const others = PRODUCTS.filter((p) => p.slug !== "clinic");

  return (
    <div className="page product-detail-page">
      <ProductDetail
        product={product}
        others={others}
        faq={CLINIC_FAQ}
        whyEyebrow="( Why Clinic Suite )"
        whyTitle={
          <>
            Built for
            <br />
            modern
            <br />
            practices
          </>
        }
        whySubtitle="A comprehensive, secure platform designed to handle appointments, patient files, and branch billing."
        reasons={CLINIC_REASONS}
      />
    </div>
  );
}
