import SectionHeader from "./SectionHeader";
import InstagramCTA from "./InstagramCTA";

const steps = [
  {
    number: "01",
    title: "Pick a Shape",
    description: "Choose from cute POP moulds like ducks, birds, homes, animals, and more.",
    accent: "bg-yellow",
  },
  {
    number: "02",
    title: "Paint Your Way",
    description: "Use the included paints to bring your mould to life in your own style.",
    accent: "bg-teal",
  },
  {
    number: "03",
    title: "DM Us on Instagram",
    description: "Explore new designs and place your order directly through Instagram.",
    accent: "bg-red text-paper",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section-pad border-b-2 border-ink">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <SectionHeader
          tag="How it works"
          title="Three simple steps"
          description="From picking a shape to placing your order — it's all easy and fun."
        />

        <div className="grid md:grid-cols-3 gap-4 mb-10">
          {steps.map((step) => (
            <article key={step.number} className="sharp bg-paper sharp-hover flex flex-col">
              <div
                className={`${step.accent} border-b-2 border-ink p-5 flex items-center justify-between`}
              >
                <span className="font-display text-3xl font-bold">{step.number}</span>
                {step.number === "03" && (
                  <span className="text-2xl anim-wiggle">📩</span>
                )}
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <h3 className="font-display text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-sm text-ink-muted leading-relaxed flex-1">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center">
          <InstagramCTA variant="yellow" size="lg" bounce>
            Explore Kits on Instagram
          </InstagramCTA>
        </div>
      </div>
    </section>
  );
}
