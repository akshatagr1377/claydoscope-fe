import Logo from "./Logo";
import InstagramCTA from "./InstagramCTA";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "How", href: "#how-it-works" },
  { label: "Kits", href: "#showcase" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-paper/95 border-b-2 border-ink">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 md:px-6 py-2.5 md:py-3">
        <a href="#" className="shrink-0 min-w-0">
          <Logo size="sm" />
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-ink-muted hover:text-ink hover:bg-peach transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <InstagramCTA variant="primary" size="sm">
          DM Us on Instagram
        </InstagramCTA>
      </nav>
    </header>
  );
}
