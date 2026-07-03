import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** "Ready to Build Something Amazing?" closing call-to-action. */
export default function PortfolioCTA() {
  return (
    <section className="ai-cta">
      <div className="ai-cta-card animate-fade-up">
        <h2>Ready to Build Something Amazing?</h2>
        <p>
          Let&apos;s discuss your project and create a solution that delivers
          real results.
        </p>
        <Link className="ai-cta-btn" href="/contact">
          Start Your Project
          <ArrowRight className="ai-cta-btn-icon" />
        </Link>
      </div>
    </section>
  );
}
