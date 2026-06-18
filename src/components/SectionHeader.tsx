type SectionHeaderProps = {
  tag: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
};

export default function SectionHeader({
  tag,
  title,
  description,
  align = "center",
  dark = false,
}: SectionHeaderProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl mb-14 ${alignClass}`}>
      <span
        className={`inline-block font-display text-xs font-bold uppercase tracking-[0.2em] px-3 py-1.5 mb-4 sharp-sm ${
          dark ? "bg-yellow text-ink" : "bg-teal text-ink"
        }`}
      >
        {tag}
      </span>
      <h2
        className={`font-display text-3xl md:text-5xl font-bold leading-tight mb-4 ${
          dark ? "text-paper" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`text-base md:text-lg leading-relaxed ${dark ? "text-paper/70" : "text-ink-muted"}`}>
          {description}
        </p>
      )}
    </div>
  );
}
