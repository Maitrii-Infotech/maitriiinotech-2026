import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AboutPageHero from "@/components/AboutPageHero";
import AboutMissionVision from "@/components/AboutMissionVision";
import AboutStory from "@/components/AboutStory";
import AboutValues from "@/components/AboutValues";
import AboutTeam from "@/components/AboutTeam";

export const metadata: Metadata = {
  title: "About Us | Your Trusted IT Partner",
  description:
    "Learn about Maitrii Infotech's mission, vision, and core values — a full-stack studio delivering innovative IT solutions.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <div className="page about-page overflow-hidden">
      <AboutPageHero />
      <AboutMissionVision />
      <AboutStory />
      <AboutValues />
      <AboutTeam />

      <section className="ai-cta">
        <div className="ai-cta-card animate-fade-up">
          <h2>Ready to Work With Us?</h2>
          <p>
            Let&apos;s discuss how we can help transform your business or
            accelerate your career.
          </p>
          <Link className="ai-cta-btn" href="/contact">
            Get in Touch
            <ArrowRight className="ai-cta-btn-icon" />
          </Link>
        </div>
      </section>
    </div>
  );
}
