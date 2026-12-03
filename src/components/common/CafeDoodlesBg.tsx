"use client";

import { motion } from "framer-motion";

interface CafeDoodlesBgProps {
  variant?: "story" | "collection" | "experience" | "motion" | "gallery" | "locations";
}

export default function CafeDoodlesBg({ variant = "story" }: CafeDoodlesBgProps) {
  const isRightSwept = variant === "story" || variant === "experience" || variant === "gallery";

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0" aria-hidden="true">
      {/* 1. Large Sculptural Organic Corner Sweep (Pinterest Editorial Color-Block) */}
      {isRightSwept ? (
        <motion.svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
          animate={{ scale: [1, 1.015, 1] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Sweeping right-side organic latte-sand shape */}
          <path
            d="M860,0 L1440,0 L1440,900 L640,900 C740,730 620,560 760,380 C870,240 770,110 860,0 Z"
            fill="#E7D7C1"
            opacity="0.52"
          />
          {/* Secondary layered soft caramel curve */}
          <path
            d="M1040,0 L1440,0 L1440,760 C1240,680 1120,500 1170,320 C1210,175 1100,85 1040,0 Z"
            fill="#DEC8AA"
            opacity="0.38"
          />
          {/* Flowing bottom wave ribbon */}
          <path
            d="M0,760 C280,690 520,830 840,770 C1120,715 1290,780 1440,740 L1440,900 L0,900 Z"
            fill="#EFE3D1"
            opacity="0.65"
          />
        </motion.svg>
      ) : (
        <motion.svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
          animate={{ scale: [1, 1.015, 1] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Sweeping left-side organic latte-sand shape */}
          <path
            d="M0,0 L620,0 C540,150 670,310 530,490 C410,645 520,780 430,900 L0,900 Z"
            fill="#E7D7C1"
            opacity="0.5"
          />
          {/* Secondary soft warm-cream arc */}
          <path
            d="M0,120 C220,180 340,360 280,560 C235,710 330,810 390,900 L0,900 Z"
            fill="#DEC8AA"
            opacity="0.35"
          />
          {/* Flowing bottom wave ribbon */}
          <path
            d="M0,745 C260,810 560,700 890,775 C1150,830 1310,730 1440,765 L1440,900 L0,900 Z"
            fill="#EFE3D1"
            opacity="0.65"
          />
        </motion.svg>
      )}

      {/* 2. Soft Organic Floating Pill / Pebble Accent */}
      <motion.div
        className={`absolute ${
          isRightSwept ? "bottom-16 left-[4%]" : "top-16 right-[5%]"
        } w-56 h-56 sm:w-72 sm:h-72 rounded-[44%_56%_62%_38%/48%_42%_58%_52%] bg-[#DFCBB0]/30 blur-[2px]`}
        animate={{
          y: [0, -14, 0],
          rotate: [0, 6, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 3. Subtle Warm Sunlit Radial Highlight */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background: isRightSwept
            ? "radial-gradient(circle at 20% 25%, rgba(255, 252, 246, 0.9) 0%, transparent 55%)"
            : "radial-gradient(circle at 80% 25%, rgba(255, 252, 246, 0.9) 0%, transparent 55%)",
        }}
      />
    </div>
  );
}
