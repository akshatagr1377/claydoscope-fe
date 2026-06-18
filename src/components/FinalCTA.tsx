import InstagramCTA from "./InstagramCTA";

export default function FinalCTA() {
  return (
    <section className="section-pad border-b-2 border-ink bg-yellow">
      <div className="mx-auto max-w-3xl px-4 md:px-6 text-center">
        <h2 className="font-display text-3xl md:text-5xl font-bold text-ink mb-4 leading-tight">
          Ready to Paint
          <br />
          Something Cute?
        </h2>
        <p className="text-ink-muted text-base md:text-lg leading-relaxed mb-8 max-w-lg mx-auto">
          Tap below and message us on Instagram to explore available designs and
          place your order.
        </p>
        <InstagramCTA variant="dark" size="lg" bounce>
          DM Us on Instagram
        </InstagramCTA>
      </div>
    </section>
  );
}
