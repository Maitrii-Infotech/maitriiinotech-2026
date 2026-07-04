import SimpleHero from "@/components/SimpleHero";

/** Hero for the Contact page — same visual language as Careers/About. */
export default function ContactHero() {
  return (
    <SimpleHero
      badge="Contact Us"
      heading="Let's Start a Conversation"
      subtext="Have a project in mind or want to learn more about our services? We'd love to hear from you. Get in touch with our team."
    />
  );
}
