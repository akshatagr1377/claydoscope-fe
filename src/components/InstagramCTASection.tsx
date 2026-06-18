import InstagramCTA from "./InstagramCTA";
import { INSTAGRAM_URL } from "../constants";

export default function InstagramCTASection() {
  return (
    <section className="section-pad border-b-2 border-ink bg-ink text-paper">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="sharp bg-red text-paper p-8 md:p-14 text-center relative overflow-hidden">
          <div className="absolute top-4 left-4 w-10 h-10 bg-yellow border-2 border-ink anim-wiggle" />
          <div className="absolute bottom-4 right-4 w-8 h-8 bg-teal border-2 border-ink anim-drift" />
          <div className="absolute top-1/2 right-8 text-3xl anim-spin-slow opacity-40 hidden md:block">
            🎨
          </div>

          <span className="inline-block sharp-sm bg-yellow text-ink font-display text-xs font-bold uppercase tracking-[0.2em] px-3 py-1.5 mb-6">
            @clay_do_scope
          </span>

          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 leading-tight">
            New Designs Drop
            <br />
            on Instagram
          </h2>

          <p className="text-paper/80 text-base md:text-lg leading-relaxed max-w-xl mx-auto mb-8">
            Follow us on Instagram to see our latest POP painting kits, new shapes,
            customer creations, and ordering updates.
          </p>

          <InstagramCTA
            variant="yellow"
            size="lg"
            bounce
            href={INSTAGRAM_URL}
            className="mx-auto"
          >
            Go to Instagram
          </InstagramCTA>
        </div>
      </div>
    </section>
  );
}
