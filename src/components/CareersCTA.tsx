import Link from "next/link";
import { ArrowRight } from "lucide-react";

/** "Don't See a Matching Role?" closing call-to-action. */
export default function CareersCTA() {
  return (
    <section className="ai-cta">
      <div className="ai-cta-card animate-fade-up">
        <h2>Don&apos;t See a Matching Role?</h2>
        <p>
          We&apos;re always looking for talented individuals. Send us your
          resume and we&apos;ll keep you in mind.
        </p>
        <Link className="ai-cta-btn" href="/contact">
          Send Your Resume
          <ArrowRight className="ai-cta-btn-icon" />
        </Link>
      </div>
    </section>
  );
}
