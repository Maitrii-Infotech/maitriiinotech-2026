import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AboutHero from "@/components/AboutHero";
import FeaturedWork from "@/components/FeaturedWork";
import Services from "@/components/Services";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="page home-page">
      <Navigation />

      <Hero />

      {/* <AboutHero /> */}

      <FeaturedWork />

      <Services />

      {/* contact cta */}
      <section className="contact-cta">
        <div className="contact-button">
          <a href="mailto:hello@maitriiinfotech.com" aria-label="Get in touch" />
          <div className="contact-text-small">
            <p>Let&apos;s build something amazing together</p>
          </div>
          <div className="contact-text-large">
            <h1>Get in touch</h1>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
