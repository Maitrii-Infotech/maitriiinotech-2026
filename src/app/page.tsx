import Hero from "@/components/Hero";
import Hero2 from "@/components/Hero2";
import AboutHero from "@/components/AboutHero";
import FeaturedWork from "@/components/FeaturedWork";
import StickyCols from "@/components/StickyCols";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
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

      <Faq />

      <ContactSection />
    </div>
  );
}
