import SectionHeader from "./SectionHeader";

const benefits = [
  { label: "Screen-free activity", icon: "📵", color: "bg-sky" },
  { label: "Fun for kids", icon: "👧", color: "bg-yellow" },
  { label: "Relaxing for adults", icon: "🧘", color: "bg-teal" },
  { label: "Great for gifting", icon: "🎁", color: "bg-peach" },
  { label: "Encourages creativity", icon: "🎨", color: "bg-red text-paper" },
  { label: "Perfect for family time", icon: "👨‍👩‍👧", color: "bg-paper" },
  { label: "Cute handmade experience", icon: "✨", color: "bg-yellow" },
];

export default function WhyPeopleLoveIt() {
  return (
    <section id="why" className="section-pad border-b-2 border-ink bg-peach">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeader
          tag="Why people love it"
          title="More than just painting"
          description="A simple activity that brings joy to kids, calm to adults, and creativity to everyone."
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {benefits.map((b, i) => (
            <div
              key={b.label}
              className={`sharp-sm ${b.color} p-4 text-center sharp-hover card-wiggle`}
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              <span className="text-2xl block mb-2">{b.icon}</span>
              <span className="font-display text-[10px] md:text-xs font-bold uppercase tracking-wider leading-tight block">
                {b.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
