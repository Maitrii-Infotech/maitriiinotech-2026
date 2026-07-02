import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

/** "Ready to Embrace AI?" closing call-to-action. */
export default function AICTA() {
  return (
    <section className="ai-cta">
      <div className="ai-cta-card animate-fade-up">
        <Sparkles className="ai-cta-icon" />
        <h2>Ready to Embrace AI?</h2>
        <p>
          Let&apos;s discuss how AI can transform your business operations and
          drive unprecedented growth.
        </p>
        <Link className="ai-cta-btn" href="/contact">
          Start Your AI Journey
          <ArrowRight className="ai-cta-btn-icon" />
        </Link>
      </div>
    </section>
  );
}
