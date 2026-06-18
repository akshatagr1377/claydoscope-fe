import InstagramCTA from "./InstagramCTA";
import { INSTAGRAM_URL } from "../constants";

const molds = [
  { label: "Ducks", emoji: "🦆", bg: "bg-yellow" },
  { label: "Birds", emoji: "🐦", bg: "bg-sky" },
  { label: "Homes", emoji: "🏠", bg: "bg-teal" },
  { label: "Animals", emoji: "🦁", bg: "bg-red text-paper" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 border-b-2 border-ink pb-24 md:pb-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-12 md:py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <span className="inline-block sharp-sm bg-teal text-ink font-display text-xs font-bold uppercase tracking-[0.2em] px-3 py-1.5 mb-6">
              Screen-free · Kids + Adults
            </span>

            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-ink leading-[1.05] mb-6">
              Paint.
              <br />
              <span className="text-red">Relax.</span>
              <br />
              Create.
            </h1>

            <p className="text-base md:text-lg text-ink-muted leading-relaxed max-w-md mb-8">
              Creative POP painting kits for kids and adults — a playful, screen-free
              activity made to relax the mind and spark creativity.
            </p>

            <div className="flex flex-wrap gap-3">
              <InstagramCTA variant="primary" size="lg" bounce>
                DM Us on Instagram
              </InstagramCTA>
              <a
                href="#showcase"
                className="sharp-sm bg-paper text-ink font-display font-bold uppercase tracking-wide px-6 py-4 text-sm sharp-hover inline-flex items-center"
              >
                See Our Kits
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="sharp bg-peach p-4 md:p-5">
              <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-ink mb-3">
                POP mould shapes
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {molds.map((mold, i) => (
                  <div
                    key={mold.label}
                    className={`sharp-sm ${mold.bg} p-4 md:p-5 flex flex-col items-center gap-1.5 card-wiggle`}
                    style={{ animationDelay: `${i * 0.3}s` }}
                  >
                    <span className="text-3xl md:text-4xl">{mold.emoji}</span>
                    <span className="font-display text-[10px] font-bold uppercase tracking-wider">
                      {mold.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -top-3 -right-2 md:-right-4 sharp-sm bg-yellow px-3 py-2 font-display text-[10px] font-bold uppercase tracking-wider anim-wiggle"
            >
              New drops on IG!
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
