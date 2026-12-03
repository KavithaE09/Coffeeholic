"use client";

import { motion } from "framer-motion";

interface CafeDoodlesBgProps {
  variant?: "story" | "collection" | "experience" | "motion" | "gallery" | "locations";
}

function CoffeeCupDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      {/* Animated rising steam */}
      <motion.path
        d="M42 36 C38 26, 48 20, 44 10"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        animate={{ y: [0, -5, 0], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path
        d="M60 34 C56 22, 66 16, 62 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
      <motion.path
        d="M78 36 C74 26, 84 20, 80 12"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        animate={{ y: [0, -4, 0], opacity: [0.4, 0.85, 0.4] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      {/* Cup body */}
      <path
        d="M28 48 H88 V68 C88 85 75 96 58 96 C41 96 28 85 28 68 V48 Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Handle */}
      <path
        d="M88 54 H96 C103 54 107 59 107 65 C107 72 102 76 95 76 H87"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Saucer */}
      <path
        d="M20 102 H96"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Heart latte art */}
      <path
        d="M58 76 C58 76 47 69 47 62 C47 58.5 50 56 53.5 56 C55.8 56 57.3 57.3 58 59 C58.7 57.3 60.2 56 62.5 56 C66 56 69 58.5 69 62 C69 69 58 76 58 76 Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CoffeeBeansDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" className={className} aria-hidden="true">
      {/* Bean 1 */}
      <g transform="rotate(-24 38 42)">
        <ellipse cx="38" cy="42" rx="18" ry="26" stroke="currentColor" strokeWidth="2.2" />
        <path d="M38 17 C31 32, 45 50, 38 67" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </g>
      {/* Bean 2 */}
      <g transform="rotate(28 68 65)">
        <ellipse cx="68" cy="65" rx="14" ry="20" stroke="currentColor" strokeWidth="2.2" />
        <path d="M68 46 C63 58, 73 72, 68 84" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function IcedDrinkDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 130" fill="none" className={className} aria-hidden="true">
      {/* Straw */}
      <path d="M64 12 L54 44" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M64 12 L78 8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      {/* Dome lid */}
      <path d="M28 48 C28 30, 82 30, 82 48" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      {/* Cup */}
      <path d="M24 48 H86 L77 114 H33 L24 48 Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      {/* Ice cubes & wave */}
      <path d="M29 72 Q42 66 55 72 T81 72" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="39" y="78" width="12" height="12" rx="2" transform="rotate(14 45 84)" stroke="currentColor" strokeWidth="1.7" />
      <rect x="57" y="84" width="11" height="11" rx="2" transform="rotate(-12 62 89)" stroke="currentColor" strokeWidth="1.7" />
      {/* Lemon slice */}
      <circle cx="77" cy="48" r="10" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function CocktailGlassDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 110 130" fill="none" className={className} aria-hidden="true">
      {/* Balloon bowl */}
      <path
        d="M25 32 C25 62, 42 74, 55 74 C68 74, 85 62, 85 32 C85 24, 79 18, 72 18 H38 C31 18, 25 24, 25 32 Z"
        stroke="currentColor"
        strokeWidth="2.3"
      />
      {/* Liquid line */}
      <path d="M28 44 Q55 50 82 44" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      {/* Stem & base */}
      <path d="M55 74 V112" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M36 112 H74" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      {/* Botanical sprig */}
      <path d="M65 44 L76 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="48" cy="36" r="2.2" fill="currentColor" />
      <circle cx="62" cy="34" r="1.8" fill="currentColor" />
    </svg>
  );
}

function CroissantDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 90" fill="none" className={className} aria-hidden="true">
      <path
        d="M20 56 C14 44, 24 26, 44 22 C54 20, 66 20, 76 22 C96 26, 106 44, 100 56 C94 66, 82 64, 74 58 C65 62, 55 62, 46 58 C38 64, 26 66, 20 56 Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M44 23 C40 36, 42 49, 46 58" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M76 23 C80 36, 78 49, 74 58" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M60 21 V59" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function SparkleDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 6 C33 22, 42 31, 58 32 C42 33, 33 42, 32 58 C31 42, 22 33, 6 32 C22 31, 31 22, 32 6 Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CafeDoodlesBg({ variant = "story" }: CafeDoodlesBgProps) {
  const layouts = {
    story: [
      { Comp: CoffeeCupDoodle, pos: "top-8 right-[6%]", size: "w-24 h-24 sm:w-32 sm:h-32", color: "text-[#8B5E33]/15", dur: 7, rot: 8 },
      { Comp: CoffeeBeansDoodle, pos: "bottom-10 right-[14%]", size: "w-20 h-20 sm:w-24 sm:h-24", color: "text-[#D49B55]/20", dur: 8.5, rot: -12 },
      { Comp: CroissantDoodle, pos: "top-1/2 left-[3%]", size: "w-24 h-20", color: "text-[#8B5E33]/12", dur: 9, rot: -6 },
      { Comp: SparkleDoodle, pos: "top-16 left-[46%]", size: "w-10 h-10", color: "text-[#FFA827]/25", dur: 5.5, rot: 15 },
    ],
    collection: [
      { Comp: IcedDrinkDoodle, pos: "top-10 left-[4%]", size: "w-20 h-24 sm:w-24 sm:h-28", color: "text-[#8B5E33]/13", dur: 8, rot: -8 },
      { Comp: CocktailGlassDoodle, pos: "top-14 right-[5%]", size: "w-20 h-24 sm:w-24 sm:h-28", color: "text-[#D49B55]/18", dur: 7.5, rot: 10 },
      { Comp: CoffeeBeansDoodle, pos: "bottom-16 left-[7%]", size: "w-20 h-20", color: "text-[#8B5E33]/13", dur: 9, rot: 14 },
      { Comp: CoffeeCupDoodle, pos: "bottom-12 right-[6%]", size: "w-24 h-24", color: "text-[#8B5E33]/14", dur: 7, rot: -6 },
      { Comp: SparkleDoodle, pos: "top-1/2 right-[2%]", size: "w-10 h-10", color: "text-[#FFA827]/22", dur: 6, rot: 20 },
    ],
    experience: [
      { Comp: CoffeeCupDoodle, pos: "top-10 left-[5%]", size: "w-24 h-24 sm:w-28 sm:h-28", color: "text-[#8B5E33]/14", dur: 7.5, rot: -8 },
      { Comp: CocktailGlassDoodle, pos: "bottom-12 right-[5%]", size: "w-24 h-28", color: "text-[#D49B55]/18", dur: 8, rot: 8 },
      { Comp: SparkleDoodle, pos: "top-24 right-[12%]", size: "w-12 h-12", color: "text-[#FFA827]/25", dur: 5, rot: 18 },
      { Comp: CoffeeBeansDoodle, pos: "bottom-16 left-[8%]", size: "w-20 h-20", color: "text-[#8B5E33]/13", dur: 9, rot: -10 },
    ],
    motion: [
      { Comp: CoffeeBeansDoodle, pos: "top-10 right-[6%]", size: "w-24 h-24", color: "text-[#8B5E33]/14", dur: 8, rot: 12 },
      { Comp: CroissantDoodle, pos: "bottom-10 left-[5%]", size: "w-24 h-20", color: "text-[#D49B55]/18", dur: 8.5, rot: -8 },
      { Comp: SparkleDoodle, pos: "top-16 left-[8%]", size: "w-10 h-10", color: "text-[#FFA827]/25", dur: 6, rot: 15 },
    ],
    gallery: [
      { Comp: IcedDrinkDoodle, pos: "top-12 right-[4%]", size: "w-24 h-28", color: "text-[#8B5E33]/14", dur: 8, rot: 8 },
      { Comp: CoffeeCupDoodle, pos: "bottom-12 left-[4%]", size: "w-24 h-24", color: "text-[#D49B55]/18", dur: 7.5, rot: -10 },
      { Comp: SparkleDoodle, pos: "top-20 left-[10%]", size: "w-10 h-10", color: "text-[#FFA827]/25", dur: 5.5, rot: 20 },
    ],
    locations: [
      { Comp: CocktailGlassDoodle, pos: "top-10 right-[6%]", size: "w-24 h-28", color: "text-[#D49B55]/18", dur: 8, rot: 8 },
      { Comp: CoffeeBeansDoodle, pos: "bottom-12 left-[5%]", size: "w-20 h-20", color: "text-[#8B5E33]/14", dur: 9, rot: -12 },
      { Comp: CroissantDoodle, pos: "bottom-14 right-[8%]", size: "w-24 h-20", color: "text-[#8B5E33]/12", dur: 8.5, rot: 6 },
    ],
  };

  const items = layouts[variant];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0" aria-hidden="true">
      {items.map((item, idx) => {
        const Icon = item.Comp;
        return (
          <motion.div
            key={`${variant}-${idx}`}
            className={`absolute ${item.pos} ${item.color}`}
            animate={{
              y: [0, -14, 0],
              rotate: [-item.rot, item.rot, -item.rot],
            }}
            transition={{
              duration: item.dur,
              repeat: Infinity,
              ease: "easeInOut",
              delay: idx * 0.7,
            }}
          >
            <Icon className={item.size} />
          </motion.div>
        );
      })}
    </div>
  );
}
