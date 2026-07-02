/** Hero for the "Do I Need AI?" page — ported from maitriiinfotech.com/do-i-need-ai. */
export default function AIHero() {
  return (
    <section className="ai-hero relative overflow-hidden pt-40 pb-24">
      {/* Gradient background */}
      <div className="absolute inset-0 z-0 bg-gradient-navy" />

      {/* Floating blobs */}
      <div className="absolute top-20 -right-32 w-96 h-96 opacity-30 animate-float-slow blur-3xl rounded-full bg-gradient-coral" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 opacity-20 animate-float-reverse blur-3xl rounded-full bg-maitrii-navy-deep" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-10 animate-pulse blur-3xl rounded-full"
        style={{
          background: "radial-gradient(circle, var(--maitrii-red) 0%, transparent 70%)",
        }}
      />

      {/* Decorative dots */}
      <div className="absolute top-32 left-20 w-2 h-2 bg-maitrii-red/40 rounded-full animate-pulse" />
      <div
        className="absolute top-48 right-32 w-3 h-3 bg-maitrii-red/30 rounded-full animate-pulse"
        style={{ animationDelay: "0.5s" }}
      />
      <div
        className="absolute bottom-20 left-1/4 w-2 h-2 bg-maitrii-red/50 rounded-full animate-pulse"
        style={{ animationDelay: "1s" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center animate-fade-up">
        <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8">
          <span className="w-2 h-2 bg-maitrii-red rounded-full animate-pulse" />
          <span className="mn text-white/90">AI Solutions</span>
        </span>

        <h1 className="text-4xl md:text-5xl lg:text-6xl text-bg mb-6">
          Bringing AI into your business isn&apos;t just a tech upgrade
          <br />
          it&apos;s a <span className="text-maitrii-red">Strategic Evolution</span>
        </h1>

        <p className="text-lg md:text-xl text-bg/80 max-w-3xl mx-auto">
          In today&apos;s hyper-connected world, doing more with less isn&apos;t just
          an option, it&apos;s survival. AI goes beyond traditional technology,
          solving problems faster, smarter, and at scale to give your business
          the edge it needs to thrive.
        </p>
      </div>
    </section>
  );
}
