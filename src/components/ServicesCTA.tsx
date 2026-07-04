import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** "Ready to Start Your Project?" closing call-to-action. */
export default function ServicesCTA() {
  return (
    <section className="ai-cta">
      <div className="ai-cta-card animate-fade-up">
        <h2>Ready to Start Your Project?</h2>
        <p>
          Let&apos;s discuss your requirements and create a solution tailored
          to your needs.
        </p>
        <Link className="ai-cta-btn" href="/contact">
          Get a Free Quote
          <ArrowRight className="ai-cta-btn-icon" />
        </Link>
      </div>
    </section>
  );
}
