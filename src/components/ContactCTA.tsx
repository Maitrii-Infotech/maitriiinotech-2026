import ConsultButton from "@/components/ConsultButton";

/** Full-bleed "Get in touch" closer for the home page — Tailwind only. */
export default function ContactCTA() {
  return (
    <section className="relative flex min-h-[85svh] w-full flex-col items-center justify-center gap-10 overflow-hidden bg-gradient-navy px-6 py-24 text-center">
      <div
        className="pointer-events-none absolute -top-24 right-[-8%] h-80 w-80 rounded-full bg-gradient-coral opacity-25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-24 left-[-8%] h-80 w-80 rounded-full bg-maitrii-red opacity-15 blur-3xl"
        aria-hidden
      />

      <span className="font-mono text-xs uppercase tracking-[0.3em] text-maitrii-red">
        Let&apos;s build something amazing together
      </span>

      <h2 className="font-rader text-5xl text-bg sm:text-6xl lg:text-8xl">
        Get in touch
      </h2>

      <ConsultButton variant="hero" label="Start a Project ↗" href="/contact" />
    </section>
  );
}
