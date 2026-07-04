import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FallingHeading from "@/components/FallingHeading";
import ProcessDiagram from "@/components/ProcessDiagram";

/**
 * "We believe in a process that works" — process section. Heading uses the
 * shared <FallingHeading /> gravity reveal (brand blocks drop away on
 * scroll-in); the draggable nodal diagram lives in <ProcessDiagram />.
 */
export default function ProcessFlow() {
  return (
    <section className="proc">
      <span className="proc-hex proc-hex--tl" aria-hidden />
      <span className="proc-hex proc-hex--br" aria-hidden />

      <div className="proc-top">
        <FallingHeading start="top 65%">
          <h2 className="proc-heading">
            We believe in a <span className="proc-heading-red">process</span> that
            works
          </h2>
        </FallingHeading>

        <div className="proc-intro">
          <p className="proc-intro-copy">
            Every engagement runs the same battle-tested path — from first brief
            to long-term support. Drag the cards around; the flow always holds.
          </p>
          <Link className="ai-cta-btn" href="/contact">
            Start Your Project
            <ArrowRight className="ai-cta-btn-icon" />
          </Link>
        </div>
      </div>

      <ProcessDiagram />
    </section>
  );
}
