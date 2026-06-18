type LogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
};

const sizeConfig = {
  sm: { img: "h-12 md:h-14", pad: "px-2 py-1.5" },
  md: { img: "h-16 md:h-[4.5rem]", pad: "px-2.5 py-2" },
  lg: { img: "h-20 md:h-24", pad: "px-3 py-2.5" },
};

export default function Logo({ className = "", size = "sm" }: LogoProps) {
  const cfg = sizeConfig[size];

  return (
    <div
      className={`inline-flex items-center justify-center shrink-0 bg-white sharp-sm ${cfg.pad}`}
    >
      <img
        src="/logo.png"
        alt="Claydoscope"
        className={`${cfg.img} w-auto max-w-[200px] md:max-w-[240px] object-contain contrast-[1.08] saturate-[1.05] ${className}`}
      />
    </div>
  );
}
