import SimpleHero from "@/components/SimpleHero";

/** Hero for the About page — same visual language as Careers/Contact. */
export default function AboutPageHero() {
  return (
    <SimpleHero
      badge="About Us"
      heading={
        <>
          Tech Partner <span className="text-maitrii-red">Who Accelerates Your Growth</span>
        </>
      }
      subtext="We turn your ideas into impactful technology experiences that drive success."
    />
  );
}
