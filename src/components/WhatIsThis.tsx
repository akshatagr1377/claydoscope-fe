import SectionHeader from "./SectionHeader";

export default function WhatIsThis() {
  return (
    <section id="about" className="section-pad border-b-2 border-ink bg-paper">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeader
          tag="What is this?"
          title="DIY POP painting kits"
          description="These are DIY POP painting kits where you get cute POP mould shapes with water-based paints. Kids and adults can paint them, relax, and enjoy a creative screen-free activity."
        />

        <div className="grid md:grid-cols-3 gap-3">
          {[
            { icon: "🧱", label: "POP mould shape", desc: "Hand-poured plaster shape ready to paint" },
            { icon: "🎨", label: "Water-based paints", desc: "Safe, vibrant colours included in every kit" },
            { icon: "🖌️", label: "Brushes included", desc: "Everything you need — just open and paint" },
          ].map((item) => (
            <div key={item.label} className="sharp-sm bg-peach p-5 sharp-hover">
              <span className="text-3xl block mb-3">{item.icon}</span>
              <h3 className="font-display font-bold text-sm uppercase tracking-wide mb-1">
                {item.label}
              </h3>
              <p className="text-sm text-ink-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
