import Hero from "@/components/Hero";
import Hero2 from "@/components/Hero2";
import AboutHero from "@/components/AboutHero";
import FeaturedWork from "@/components/FeaturedWork";
import StickyCols from "@/components/StickyCols";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="page home-page">
      {/* <Hero /> */}
      <Hero2 />

      {/* <AboutHero /> */}
      <WhyChooseUs />
      {/* <FeaturedWork /> */}

      <StickyCols />

      <Services />

      <Testimonials />

      {/* old contact cta — replaced by <ContactSection /> (same form/backend
          used on /contact, just reused here as the home page's closer)
      <section className="contact-cta">
        <div className="contact-button">
          <Link href="/contact" aria-label="Get in touch" />
          <div className="contact-text-small">
            <p>Let&apos;s build something amazing together</p>
          </div>
          <div className="contact-text-large">
            <h1>Get in touch</h1>
          </div>
        </div>
      </section>
      */}
      <ContactSection />
    </div>
  );
}
