import Logo from "./Logo";
import InstagramIcon from "./InstagramIcon";
import { INSTAGRAM_URL } from "../constants";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper py-10 pb-24 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start gap-4">
            <Logo size="lg" />
            <p className="text-sm text-paper/60 text-center md:text-left">
              DIY POP painting kits — order via Instagram DM.
            </p>
          </div>

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="sharp-sm bg-paper text-ink px-5 py-3 font-display text-sm font-bold uppercase tracking-wider sharp-hover inline-flex items-center gap-2"
          >
            <InstagramIcon />
            @clay_do_scope
          </a>
        </div>

        <div className="mt-8 pt-6 border-t-2 border-paper/10 text-center">
          <p className="font-display text-xs font-bold uppercase tracking-[0.2em] text-paper/40">
            © {new Date().getFullYear()} Claydoscope — Paint. Relax. Create.
          </p>
        </div>
      </div>
    </footer>
  );
}
