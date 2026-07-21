import type { Metadata } from "next";
import ContactHero from "@/components/ContactHero";
import ContactSection from "@/components/ContactSection";
import ContactMap from "@/components/ContactMap";

export const metadata: Metadata = {
  title: "Contact Us | Maitrii Infotech",
  description:
    "Contact Maitrii Infotech for IT services, training inquiries, or career opportunities. Get in touch with our team in Jaipur, India.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <div className="page contact-page">
      <ContactHero />
      <ContactSection />
      <ContactMap />
    </div>
  );
}
