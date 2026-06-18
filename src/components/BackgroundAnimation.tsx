import type { ReactNode } from "react";

type FloatItem = {
  id: string;
  top: string;
  left: string;
  anim: string;
  delay: string;
  content: ReactNode;
};

function PaintSplash({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 60 60" className="w-full h-full" fill={color}>
      <path d="M30 5 C45 15, 55 30, 40 50 C25 58, 10 45, 8 28 C6 15, 18 2, 30 5Z" />
      <circle cx="18" cy="22" r="4" opacity="0.6" />
      <circle cx="42" cy="35" r="3" opacity="0.5" />
    </svg>
  );
}

function BrushStroke({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 80 24" className="w-full h-full" fill="none">
      <path
        d="M2 14 Q20 4, 40 12 Q60 20, 78 8"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="square"
      />
    </svg>
  );
}

function StarDoodle({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 40 40" className="w-full h-full" fill="none" stroke={color} strokeWidth="2.5">
      <path d="M20 2 L24 16 L38 16 L27 24 L31 38 L20 30 L9 38 L13 24 L2 16 L16 16 Z" />
    </svg>
  );
}

function MoldHouse() {
  return (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" stroke="#111" strokeWidth="2">
      <rect x="10" y="22" width="28" height="22" fill="#F5C832" />
      <polygon points="8,22 24,8 40,22" fill="#E8453C" stroke="#111" strokeWidth="2" />
      <rect x="20" y="30" width="8" height="14" fill="#3DBFB0" />
    </svg>
  );
}

function MoldDuck() {
  return (
    <svg viewBox="0 0 48 48" className="w-full h-full" fill="none" stroke="#111" strokeWidth="2">
      <ellipse cx="24" cy="28" rx="16" ry="12" fill="#F5C832" />
      <circle cx="34" cy="18" r="8" fill="#F5C832" />
      <polygon points="42,18 48,16 42,22" fill="#E8453C" />
      <ellipse cx="18" cy="38" rx="6" ry="3" fill="#3DBFB0" />
    </svg>
  );
}

function ColorDrop({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 20 28" className="w-full h-full" fill={color} stroke="#111" strokeWidth="1.5">
      <path d="M10 2 C16 12, 18 18, 10 26 C2 18, 4 12, 10 2Z" />
    </svg>
  );
}

const items: FloatItem[] = [
  {
    id: "splash-1",
    top: "8%",
    left: "5%",
    anim: "anim-splash",
    delay: "0s",
    content: <PaintSplash color="#E8453C" />,
  },
  {
    id: "splash-2",
    top: "15%",
    left: "82%",
    anim: "anim-drift",
    delay: "1s",
    content: <PaintSplash color="#3DBFB0" />,
  },
  {
    id: "house-1",
    top: "22%",
    left: "72%",
    anim: "anim-drift-reverse",
    delay: "0.5s",
    content: <MoldHouse />,
  },
  {
    id: "duck-1",
    top: "55%",
    left: "3%",
    anim: "anim-drift",
    delay: "2s",
    content: <MoldDuck />,
  },
  {
    id: "brush-1",
    top: "40%",
    left: "88%",
    anim: "anim-brush",
    delay: "0s",
    content: <BrushStroke color="#E8453C" />,
  },
  {
    id: "brush-2",
    top: "70%",
    left: "15%",
    anim: "anim-brush",
    delay: "3s",
    content: <BrushStroke color="#3DBFB0" />,
  },
  {
    id: "star-1",
    top: "12%",
    left: "45%",
    anim: "anim-wiggle",
    delay: "0s",
    content: <StarDoodle color="#F5C832" />,
  },
  {
    id: "star-2",
    top: "78%",
    left: "70%",
    anim: "anim-wiggle",
    delay: "1.5s",
    content: <StarDoodle color="#E8453C" />,
  },
  {
    id: "drop-1",
    top: "30%",
    left: "20%",
    anim: "anim-drop",
    delay: "0s",
    content: <ColorDrop color="#7EC8E3" />,
  },
  {
    id: "drop-2",
    top: "50%",
    left: "60%",
    anim: "anim-drop",
    delay: "2.5s",
    content: <ColorDrop color="#E8453C" />,
  },
  {
    id: "drop-3",
    top: "65%",
    left: "90%",
    anim: "anim-drop",
    delay: "1s",
    content: <ColorDrop color="#F5C832" />,
  },
  {
    id: "splash-3",
    top: "85%",
    left: "40%",
    anim: "anim-splash",
    delay: "2s",
    content: <PaintSplash color="#7EC8E3" />,
  },
  {
    id: "house-2",
    top: "88%",
    left: "8%",
    anim: "anim-drift-reverse",
    delay: "1s",
    content: <MoldHouse />,
  },
  {
    id: "duck-2",
    top: "35%",
    left: "92%",
    anim: "anim-drift",
    delay: "3s",
    content: <MoldDuck />,
  },
  {
    id: "icon-brush",
    top: "48%",
    left: "8%",
    anim: "anim-wiggle",
    delay: "0.5s",
    content: <span className="text-2xl">🖌️</span>,
  },
  {
    id: "icon-palette",
    top: "62%",
    left: "48%",
    anim: "anim-spin-slow",
    delay: "0s",
    content: <span className="text-xl">🎨</span>,
  },
  {
    id: "icon-star",
    top: "5%",
    left: "68%",
    anim: "anim-drift",
    delay: "2s",
    content: <span className="text-xl">⭐</span>,
  },
];

export default function BackgroundAnimation() {
  return (
    <div
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(#111 1px, transparent 1px), linear-gradient(90deg, #111 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {items.map((item) => (
        <div
          key={item.id}
          className={`absolute w-10 h-10 md:w-14 md:h-14 opacity-30 ${item.anim}`}
          style={{
            top: item.top,
            left: item.left,
            animationDelay: item.delay,
          }}
        >
          {item.content}
        </div>
      ))}

      {/* Doodle squiggles */}
      <svg
        className="absolute top-[18%] left-[30%] w-24 h-8 opacity-20 anim-brush"
        viewBox="0 0 96 32"
        fill="none"
      >
        <path
          d="M2 20 Q24 4, 48 18 Q72 32, 94 12"
          stroke="#111"
          strokeWidth="2"
          strokeLinecap="square"
        />
      </svg>
      <svg
        className="absolute bottom-[25%] right-[25%] w-20 h-20 opacity-15 anim-drift-reverse"
        viewBox="0 0 80 80"
        fill="none"
      >
        <circle cx="40" cy="40" r="30" stroke="#3DBFB0" strokeWidth="2" strokeDasharray="6 4" />
      </svg>
    </div>
  );
}
