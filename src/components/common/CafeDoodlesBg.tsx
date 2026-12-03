"use client";

import { motion } from "framer-motion";
import { useId } from "react";

interface CafeDoodlesBgProps {
  variant?: "story" | "collection" | "experience" | "motion" | "gallery" | "locations";
}

function CoffeeCupDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <motion.path
        d="M42 36 C38 26, 48 20, 44 10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        animate={{ y: [0, -5, 0], opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.path
        d="M60 34 C56 22, 66 16, 62 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      />
      <motion.path
        d="M78 36 C74 26, 84 20, 80 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        animate={{ y: [0, -4, 0], opacity: [0.4, 0.85, 0.4] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <path d="M28 48 H88 V68 C88 85 75 96 58 96 C41 96 28 85 28 68 V48 Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M88 54 H96 C103 54 107 59 107 65 C107 72 102 76 95 76 H87" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M20 102 H96" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M58 76 C58 76 47 69 47 62 C47 58.5 50 56 53.5 56 C55.8 56 57.3 57.3 58 59 C58.7 57.3 60.2 56 62.5 56 C66 56 69 58.5 69 62 C69 69 58 76 58 76 Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

function CoffeeRingDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true">
      <circle cx="80" cy="80" r="56" stroke="currentColor" strokeWidth="3.5" strokeDasharray="18 6 42 4 12 8" opacity="0.65" />
      <circle cx="83" cy="78" r="52" stroke="currentColor" strokeWidth="1.5" strokeDasharray="30 12 10 8" opacity="0.45" />
      <circle cx="34" cy="118" r="5" fill="currentColor" opacity="0.3" />
      <circle cx="128" cy="46" r="3" fill="currentColor" opacity="0.35" />
    </svg>
  );
}

function BotanicalLeafDoodle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 140" fill="none" className={className} aria-hidden="true">
      <path d="M60 128 C58 92, 62 54, 72 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M61 98 C40 94, 24 78, 22 60 C38 62, 52 74, 61 98 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M62 72 C84 68, 98 52, 100 34 C82 36, 68 48, 62 72 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M66 46 C48 42, 36 28, 34 14 C50 16, 60 28, 66 46 Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
}

export default function CafeDoodlesBg({ variant = "story" }: CafeDoodlesBgProps) {
  const rawId = useId().replace(/:/g, "");
  const patternId = `cafe-pattern-${variant}-${rawId}`;
  const noiseId = `paper-grain-${variant}-${rawId}`;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0" aria-hidden="true">
      {/* 1. Warm Sunlit Cafe Window Light Shaft */}
      <div
        className="absolute -top-1/4 -left-1/4 w-[140%] h-[140%] opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at 25% 20%, rgba(255, 248, 232, 0.85) 0%, rgba(255, 224, 170, 0.22) 35%, transparent 70%)",
        }}
      />

      {/* 2. Seamless Pinterest-style Hand-Drawn Cafe Sketch Wallpaper */}
      <motion.svg
        className="absolute -inset-8 w-[calc(100%+4rem)] h-[calc(100%+4rem)] text-[#8B5E33]/[0.075]"
        animate={{ x: [0, -14, 0], y: [0, -10, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      >
        <defs>
          <pattern id={patternId} width="260" height="260" patternUnits="userSpaceOnUse">
            {/* Mini Coffee Cup */}
            <g transform="translate(26, 28) rotate(-8)">
              <path d="M6 16 H32 V26 C32 34 26 39 19 39 C12 39 6 34 6 26 V16 Z" stroke="currentColor" strokeWidth="1.6" fill="none" />
              <path d="M32 19 H36 C39 19 41 21 41 24 C41 27 39 29 36 29 H32" stroke="currentColor" strokeWidth="1.6" fill="none" />
              <path d="M2 42 H36" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M14 11 C12 7, 16 4, 14 0 M22 11 C20 7, 24 4, 22 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none" />
            </g>

            {/* Coffee Bean Pair */}
            <g transform="translate(130, 32) rotate(22)">
              <ellipse cx="12" cy="14" rx="8" ry="12" stroke="currentColor" strokeWidth="1.6" fill="none" />
              <path d="M12 2 C9 9, 15 18, 12 26" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" fill="none" />
              <ellipse cx="30" cy="24" rx="6" ry="9" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path d="M30 15 C28 20, 32 27, 30 33" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" fill="none" />
            </g>

            {/* Pour-Over / Chemex */}
            <g transform="translate(200, 120) rotate(10)">
              <path d="M8 4 H36 L26 22 L38 44 C39 47 37 50 33 50 H11 C7 50 5 47 6 44 L18 22 L8 4 Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill="none" />
              <path d="M15 22 H29" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </g>

            {/* Croissant */}
            <g transform="translate(30, 150) rotate(14)">
              <path d="M4 22 C1 16, 6 8, 16 6 C22 5, 28 5, 34 6 C44 8, 49 16, 46 22 C43 26, 37 25, 33 22 C28 24, 22 24, 17 22 C13 25, 7 26, 4 22 Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
              <path d="M17 7 V22 M25 6 V23 M33 7 V22" stroke="currentColor" strokeWidth="1.2" />
            </g>

            {/* Iced Drink / Boba */}
            <g transform="translate(120, 145) rotate(-10)">
              <path d="M22 0 L18 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M6 14 H30 L27 44 H9 L6 14 Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill="none" />
              <path d="M8 25 Q18 21 28 25" stroke="currentColor" strokeWidth="1.3" fill="none" />
            </g>

            {/* Botanical Leaf Sprig */}
            <g transform="translate(195, 24) rotate(-18)">
              <path d="M14 42 Q16 20 22 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
              <path d="M15 28 C6 26, 4 18, 8 14 C13 15, 16 21, 15 28 Z" stroke="currentColor" strokeWidth="1.4" fill="none" />
              <path d="M18 18 C27 16, 29 8, 25 4 C20 5, 17 11, 18 18 Z" stroke="currentColor" strokeWidth="1.4" fill="none" />
            </g>

            {/* Sparkles & Dots */}
            <path d="M96 96 L98 102 L104 104 L98 106 L96 112 L94 106 L88 104 L94 102 Z" stroke="currentColor" strokeWidth="1.2" fill="none" />
            <path d="M224 220 L226 225 L231 227 L226 229 L224 234 L222 229 L217 227 L222 225 Z" stroke="currentColor" strokeWidth="1.2" fill="none" />
            <circle cx="78" cy="224" r="2.2" fill="currentColor" />
            <circle cx="172" cy="96" r="1.8" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </motion.svg>

      {/* 3. Artisanal Paper Grain Texture Overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.035] mix-blend-multiply">
        <filter id={noiseId}>
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#${noiseId})`} />
      </svg>

      {/* 4. Organic Coffee Ring Stains & Hero Accent Sketches */}
      <motion.div
        className="absolute -top-10 -right-10 text-[#C4A77D]/25"
        animate={{ rotate: [0, 8, 0], scale: [1, 1.03, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      >
        <CoffeeRingDoodle className="w-52 h-52 sm:w-64 sm:h-64" />
      </motion.div>

      <motion.div
        className="absolute -bottom-14 -left-10 text-[#8B5E33]/15"
        animate={{ rotate: [0, -10, 0], scale: [1, 1.04, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      >
        <CoffeeRingDoodle className="w-48 h-48 sm:w-60 sm:h-60" />
      </motion.div>

      {variant === "story" || variant === "experience" || variant === "gallery" ? (
        <motion.div
          className="absolute bottom-8 right-[6%] text-[#8B5E33]/18"
          animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <CoffeeCupDoodle className="w-24 h-24 sm:w-28 sm:h-28" />
        </motion.div>
      ) : (
        <motion.div
          className="absolute bottom-8 right-[5%] text-[#8B5E33]/18"
          animate={{ y: [0, -12, 0], rotate: [-5, 5, -5] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        >
          <BotanicalLeafDoodle className="w-24 h-28 sm:w-28 sm:h-32" />
        </motion.div>
      )}
    </div>
  );
}
