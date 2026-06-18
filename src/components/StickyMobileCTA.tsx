import InstagramCTA from "./InstagramCTA";

export default function StickyMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden p-3 bg-paper/95 border-t-2 border-ink">
      <InstagramCTA variant="primary" size="md" bounce className="w-full">
        DM Us on Instagram
      </InstagramCTA>
    </div>
  );
}
