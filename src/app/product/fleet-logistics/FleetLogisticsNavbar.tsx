import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LOGO } from "@/data/media";
import ConsultButton from "@/components/ConsultButton";

/** Fleet & Logistics' own navbar — this page runs its own red/cream scope
 * (fleet-logistics.css), so it doesn't share the sitewide navy <Navigation />
 * (hidden for this route in Navigation.tsx). Simple sticky bar, no mega
 * menu — there's nothing to nest, just a way back and the consult CTA. */
export default function FleetLogisticsNavbar() {
  return (
    <nav className="sticky top-0 z-[999] flex items-center justify-between gap-4 border-b border-black/10 bg-(--fl-cream)/90 px-6 py-4 backdrop-blur-sm md:px-12">
      <Link href="/" aria-label="Maitrii Infotech home" className="shrink-0">
        <img src={LOGO} alt="Maitrii Infotech" className="h-8 w-auto md:h-9" />
      </Link>

      <Link
        href="/product"
        className="mn hidden items-center gap-1.5 text-xs text-black/70 transition-colors hover:text-maitrii-red sm:inline-flex"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
        All Products
      </Link>

      <ConsultButton variant="nav" label="Request Demo" href="/contact" />
    </nav>
  );
}
