import type { ReactNode } from "react";
import { INSTAGRAM_DM_URL } from "../constants";
import InstagramIcon from "./InstagramIcon";

type InstagramCTAProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "dark" | "yellow";
  size?: "sm" | "md" | "lg";
  bounce?: boolean;
  className?: string;
  href?: string;
};

const variants = {
  primary: "bg-red text-paper sharp",
  secondary: "bg-paper text-ink sharp-sm",
  dark: "bg-ink text-paper sharp",
  yellow: "bg-yellow text-ink sharp",
};

const sizes = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3.5 text-sm",
  lg: "px-8 py-4 text-base",
};

export default function InstagramCTA({
  children,
  variant = "primary",
  size = "md",
  bounce = false,
  className = "",
  href = INSTAGRAM_DM_URL,
}: InstagramCTAProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        inline-flex items-center justify-center gap-2.5
        font-display font-bold uppercase tracking-wide
        sharp-hover
        ${variants[variant]}
        ${sizes[size]}
        ${bounce ? "cta-bounce" : ""}
        ${className}
      `}
    >
      <InstagramIcon className={size === "sm" ? "w-4 h-4" : "w-5 h-5"} />
      {children}
    </a>
  );
}
