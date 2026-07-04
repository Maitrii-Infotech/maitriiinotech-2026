import SimpleHero from "@/components/SimpleHero";

/** Hero for the Careers page — ported from maitriiinfotech.com/careers. */
export default function CareersHero() {
  return (
    <SimpleHero
      badge="Careers"
      heading={
        <>
          Build Your <span className="text-maitrii-red">Career</span> With Us
        </>
      }
      subtext="We believe in fostering talent and creating an environment where creativity and innovation thrive. If you're passionate about making a difference, explore our open roles and join the team."
    />
  );
}
