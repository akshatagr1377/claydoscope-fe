import SectionHeader from "./SectionHeader";
import InstagramCTA from "./InstagramCTA";
import { INSTAGRAM_URL } from "../constants";

const products = [
  { name: "Duck", emoji: "🦆", label: "Bestseller", color: "bg-yellow" },
  { name: "Bird", emoji: "🐦", label: "New!", color: "bg-sky" },
  { name: "Home", emoji: "🏠", label: "Classic", color: "bg-teal" },
  { name: "Lion", emoji: "🦁", label: "Kids fav", color: "bg-red text-paper" },
  { name: "Elephant", emoji: "🐘", label: "Cute", color: "bg-peach" },
  { name: "Star", emoji: "⭐", label: "Fun", color: "bg-yellow" },
  { name: "Heart", emoji: "❤️", label: "Gift", color: "bg-red text-paper" },
  { name: "Rocket", emoji: "🚀", label: "Cool", color: "bg-sky" },
];

export default function ProductShowcase() {
  return (
    <section id="showcase" className="section-pad border-b-2 border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeader
          tag="Our kits"
          title="POP mould shapes"
          description="Each kit comes with a mould, water-based paints, and brushes. Tap any shape to see more on Instagram."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-10">
          {products.map((product, i) => (
            <a
              key={product.name}
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="sharp bg-cream sharp-hover group block card-wiggle"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div
                className={`${product.color} border-b-2 border-ink p-6 md:p-8 flex items-center justify-center relative`}
              >
                <span className="text-4xl md:text-5xl group-hover:scale-110 transition-transform">
                  {product.emoji}
                </span>
                <span className="absolute top-2 right-2 sharp-sm bg-paper text-ink font-display text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.5">
                  {product.label}
                </span>
              </div>
              <div className="p-3 flex items-center justify-between">
                <span className="font-display text-xs font-bold uppercase tracking-wider">
                  {product.name}
                </span>
                <span className="text-[10px] font-display font-bold uppercase tracking-wider text-red group-hover:underline">
                  View on IG →
                </span>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center">
          <InstagramCTA variant="primary" size="lg" bounce>
            Tap to See New Designs
          </InstagramCTA>
        </div>
      </div>
    </section>
  );
}
