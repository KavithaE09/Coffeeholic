"use client";

import { motion, useMotionValue, useTransform, type MotionValue } from "framer-motion";

interface CafeDoodlesBgProps {
  variant?: "hero" | "story" | "collection" | "experience" | "motion" | "gallery" | "locations";
  tone?: "dark" | "light";
  isPaused?: boolean;
  reducedMotion?: boolean;
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
}


interface SketchProps {
  className?: string;
  draw?: boolean;
  delay?: number;
}

function pProps(draw?: boolean, delay = 0) {
  return draw
    ? {
        pathLength: 100,
        className: "doodle-draw-path",
        style: { animationDelay: `${delay}s` },
      }
    : {};
}

function CupSketch({ className = "", draw, delay = 0 }: SketchProps) {
  return (
    <svg viewBox="0 0 110 110" fill="none" className={className} aria-hidden="true">
      <path d="M40 32 C37 22, 46 16, 42 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...pProps(draw, delay)} />
      <path d="M55 30 C52 20, 61 14, 57 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...pProps(draw, delay + 0.08)} />
      <path d="M70 32 C67 22, 76 16, 72 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...pProps(draw, delay + 0.16)} />
      <path d="M26 42 H80 V62 C80 77 68 88 53 88 C38 88 26 77 26 62 V42 Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...pProps(draw, delay + 0.1)} />
      <path d="M80 48 H88 C94 48 98 52 98 58 C98 64 93 68 87 68 H79" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...pProps(draw, delay + 0.2)} />
      <path d="M18 94 H88" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...pProps(draw, delay + 0.25)} />
    </svg>
  );
}

function BeansSketch({ className = "", draw, delay = 0 }: SketchProps) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      <g transform="rotate(-24 36 42)">
        <ellipse cx="36" cy="42" rx="16" ry="24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...pProps(draw, delay)} />
        <path d="M36 19 C30 33, 42 50, 36 65" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...pProps(draw, delay + 0.15)} />
      </g>
      <g transform="rotate(26 68 64)">
        <ellipse cx="68" cy="64" rx="12" ry="18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...pProps(draw, delay + 0.1)} />
        <path d="M68 47 C64 58, 72 70, 68 81" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...pProps(draw, delay + 0.22)} />
      </g>
    </svg>
  );
}

function MokaPotSketch({ className = "", draw, delay = 0 }: SketchProps) {
  return (
    <svg viewBox="0 0 110 120" fill="none" className={className} aria-hidden="true">
      {/* Top lid knob */}
      <path d="M51 14 H59 L57 20 H53 Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...pProps(draw, delay)} />
      {/* Conical lid */}
      <path d="M34 30 L55 20 L76 30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...pProps(draw, delay + 0.08)} />
      {/* Upper octagonal boiler + spout */}
      <path d="M26 36 L34 30 H76 L72 62 H38 L34 30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...pProps(draw, delay + 0.14)} />
      <path d="M34 36 L24 34 L34 45" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...pProps(draw, delay + 0.2)} />
      {/* Handle */}
      <path d="M75 34 C89 34, 92 48, 86 64 C83 70, 77 72, 72 72" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...pProps(draw, delay + 0.24)} />
      {/* Waist & Lower chamber */}
      <path d="M38 62 H72 L78 96 C78 100, 74 102, 55 102 C36 102, 32 100, 32 96 L38 62 Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...pProps(draw, delay + 0.28)} />
      {/* Vertical facet ribs */}
      <path d="M55 30 V102" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...pProps(draw, delay + 0.34)} />
    </svg>
  );
}

function CroissantSketch({ className = "", draw, delay = 0 }: SketchProps) {
  return (
    <svg viewBox="0 0 120 80" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 52 C14 34, 34 18, 60 18 C86 18, 106 34, 104 52 C98 58, 86 58, 78 52 C68 45, 52 45, 42 52 C34 58, 22 58, 16 52 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...pProps(draw, delay)}
      />
      <path d="M44 20 C41 32, 42 42, 46 50" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...pProps(draw, delay + 0.14)} />
      <path d="M76 20 C79 32, 78 42, 74 50" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...pProps(draw, delay + 0.22)} />
      <path d="M29 29 C28 38, 29 46, 32 52" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...pProps(draw, delay + 0.28)} />
      <path d="M91 29 C92 38, 91 46, 88 52" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...pProps(draw, delay + 0.34)} />
    </svg>
  );
}

function LeafSketch({ className = "", draw, delay = 0 }: SketchProps) {
  return (
    <svg viewBox="0 0 100 120" fill="none" className={className} aria-hidden="true">
      <path d="M48 110 C47 78, 52 44, 62 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...pProps(draw, delay)} />
      <path d="M49 84 C30 80, 18 66, 16 50 C31 52, 42 62, 49 84 Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...pProps(draw, delay + 0.14)} />
      <path d="M52 58 C72 54, 84 40, 86 24 C70 26, 58 38, 52 58 Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...pProps(draw, delay + 0.24)} />
    </svg>
  );
}

function SteamSwirlSketch({ className = "", draw, delay = 0 }: SketchProps) {
  return (
    <svg viewBox="0 0 90 120" fill="none" className={className} aria-hidden="true">
      <path
        d="M36 104 C20 84, 58 70, 40 48 C24 30, 56 18, 42 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        {...pProps(draw, delay)}
      />
      <path
        d="M60 96 C48 80, 74 66, 58 48 C48 36, 68 24, 58 12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        {...pProps(draw, delay + 0.18)}
      />
    </svg>
  );
}

function SparklesSketch({ className = "", draw, delay = 0 }: SketchProps) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 10 C33 24, 40 31, 54 32 C40 33, 33 40, 32 54 C31 40, 24 33, 10 32 C24 31, 31 24, 32 10 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...pProps(draw, delay)}
      />
      <path
        d="M60 48 C61 54, 64 57, 70 58 C64 59, 61 62, 60 68 C59 62, 56 59, 50 58 C56 57, 59 54, 60 48 Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...pProps(draw, delay + 0.16)}
      />
    </svg>
  );
}

function SketchLoopArrow({ className = "", draw, delay = 0 }: SketchProps) {
  return (
    <svg viewBox="0 0 110 60" fill="none" className={className} aria-hidden="true">
      <path
        d="M8 42 C24 42, 34 16, 46 18 C58 20, 52 44, 40 40 C30 37, 38 14, 64 16 C82 18, 92 28, 100 34"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        {...pProps(draw, delay)}
      />
      <path
        d="M93 26 L101 35 L90 38"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...pProps(draw, delay + 0.3)}
      />
    </svg>
  );
}

interface DoodleItem {
  Comp: React.ComponentType<SketchProps>;
  pos: string;
  size: string;
  dur: number;
  y: number;
  px: number;
  py: number;
}

function ParallaxDoodle({
  item,
  idx,
  draw,
  isPaused,
  reducedMotion,
  mouseX,
  mouseY,
}: {
  item: DoodleItem;
  idx: number;
  draw: boolean;
  isPaused: boolean;
  reducedMotion: boolean;
  mouseX?: MotionValue<number>;
  mouseY?: MotionValue<number>;
}) {
  const Icon = item.Comp;
  const defaultX = useMotionValue(0);
  const defaultY = useMotionValue(0);
  const safeX = mouseX ?? defaultX;
  const safeY = mouseY ?? defaultY;

  const parallaxX = useTransform(safeX, [-0.5, 0.5], [item.px, -item.px]);
  const parallaxY = useTransform(safeY, [-0.5, 0.5], [item.py, -item.py]);

  const animateFloat = !isPaused && !reducedMotion;

  return (
    <motion.div
      style={
        mouseX && mouseY && !reducedMotion
          ? { x: parallaxX, y: parallaxY }
          : undefined
      }
      className={`absolute ${item.pos}`}
    >
      <motion.div
        animate={
          animateFloat
            ? {
                y: [0, -item.y, 0],
                rotate: [-2.2, 2.2, -2.2],
              }
            : { y: 0, rotate: 0 }
        }
        transition={{
          duration: item.dur,
          repeat: animateFloat ? Infinity : 0,
          ease: "easeInOut",
          delay: idx * 0.45,
        }}
      >
        <Icon className={item.size} draw={draw} delay={idx * 0.16} />
      </motion.div>
    </motion.div>
  );
}

export default function CafeDoodlesBg({
  variant = "story",
  tone,
  isPaused = false,
  reducedMotion = false,
  mouseX,
  mouseY,
}: CafeDoodlesBgProps) {
  const colorClass =
    tone === "light"
      ? "text-[#5A4130]/[0.07]"
      : tone === "dark"
      ? "text-[#FFF4E3]/[0.12]"
      : "text-[var(--sec-doodle)]";

  // Scattered carefully around left-half perimeter on Hero so text & buttons remain crystal clear
  const layouts: Record<NonNullable<CafeDoodlesBgProps["variant"]>, DoodleItem[]> = {
    hero: [
      { Comp: BeansSketch, pos: "top-[84px] left-[2.5%]", size: "w-14 h-14 sm:w-18 sm:h-18", dur: 7.5, y: 10, px: 16, py: 12 },
      { Comp: SketchLoopArrow, pos: "top-[106px] left-[9.5%] hidden sm:block rotate-[-8deg]", size: "w-16 h-10", dur: 9, y: 7, px: 12, py: 10 },
      { Comp: MokaPotSketch, pos: "top-[82px] left-[19%] hidden md:block", size: "w-16 h-20", dur: 8.5, y: 11, px: 18, py: 14 },
      { Comp: SteamSwirlSketch, pos: "top-[92px] left-[33%] hidden lg:block", size: "w-14 h-20", dur: 9.5, y: 10, px: 14, py: 16 },
      { Comp: SparklesSketch, pos: "top-[132px] left-[43%] hidden xl:block", size: "w-12 h-12", dur: 6.8, y: 8, px: 20, py: 14 },
      { Comp: CupSketch, pos: "bottom-[88px] left-[7%] hidden lg:block", size: "w-20 h-20", dur: 8, y: 10, px: 15, py: 12 },
      { Comp: CroissantSketch, pos: "bottom-[28px] left-[18%] hidden sm:block rotate-[-6deg]", size: "w-20 h-14", dur: 7.8, y: 9, px: 17, py: 14 },
      { Comp: SketchLoopArrow, pos: "bottom-[58px] left-[29%] hidden lg:block rotate-[168deg]", size: "w-16 h-10", dur: 9.2, y: 7, px: 11, py: 11 },
      { Comp: LeafSketch, pos: "bottom-[28px] left-[38%] hidden lg:block", size: "w-14 h-18", dur: 8.8, y: 9, px: 18, py: 15 },
    ],
    story: [
      { Comp: CupSketch, pos: "top-10 right-[4%]", size: "w-20 h-20 sm:w-24 sm:h-24", dur: 8, y: 10, px: 0, py: 0 },
      { Comp: BeansSketch, pos: "bottom-12 right-[8%]", size: "w-18 h-18", dur: 9, y: 8, px: 0, py: 0 },
      { Comp: SparklesSketch, pos: "bottom-14 left-[4%]", size: "w-14 h-14", dur: 7, y: 8, px: 0, py: 0 },
    ],
    collection: [
      { Comp: BeansSketch, pos: "top-10 right-[4%]", size: "w-20 h-20", dur: 8.5, y: 10, px: 0, py: 0 },
      { Comp: SteamSwirlSketch, pos: "bottom-14 left-[3%]", size: "w-16 h-20", dur: 9, y: 10, px: 0, py: 0 },
      { Comp: LeafSketch, pos: "bottom-12 right-[5%]", size: "w-16 h-20", dur: 8, y: 9, px: 0, py: 0 },
    ],
    experience: [
      { Comp: CupSketch, pos: "top-10 right-[5%]", size: "w-20 h-20", dur: 8, y: 10, px: 0, py: 0 },
      { Comp: SparklesSketch, pos: "bottom-10 left-[4%]", size: "w-16 h-16", dur: 7, y: 8, px: 0, py: 0 },
    ],
    motion: [
      { Comp: SteamSwirlSketch, pos: "top-10 right-[5%]", size: "w-16 h-20", dur: 8.5, y: 10, px: 0, py: 0 },
      { Comp: BeansSketch, pos: "bottom-12 left-[4%]", size: "w-18 h-18", dur: 9, y: 8, px: 0, py: 0 },
    ],
    gallery: [
      { Comp: LeafSketch, pos: "top-10 right-[4%]", size: "w-18 h-22", dur: 8, y: 10, px: 0, py: 0 },
      { Comp: SparklesSketch, pos: "bottom-12 left-[4%]", size: "w-16 h-16", dur: 7.5, y: 8, px: 0, py: 0 },
    ],
    locations: [
      { Comp: CupSketch, pos: "top-10 right-[4%]", size: "w-20 h-20", dur: 8, y: 10, px: 0, py: 0 },
      { Comp: BeansSketch, pos: "bottom-10 left-[4%]", size: "w-18 h-18", dur: 9, y: 8, px: 0, py: 0 },
    ],
  };

  const items = layouts[variant];
  const drawOnLoad = variant === "hero" && !reducedMotion;

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none z-[3] ${colorClass}`}
      aria-hidden="true"
    >
      {items.map((item, idx) => (
        <ParallaxDoodle
          key={`${variant}-${idx}`}
          item={item}
          idx={idx}
          draw={drawOnLoad}
          isPaused={isPaused}
          reducedMotion={reducedMotion}
          mouseX={mouseX}
          mouseY={mouseY}
        />
      ))}
    </div>
  );
}