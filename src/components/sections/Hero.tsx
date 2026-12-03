"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import NeonSign from "@/components/common/NeonSign";
import { useLanguage } from "@/context/LanguageContext";

interface HeroProps {
  onOpenReservation?: () => void;
}

interface ReelScene {
  id: string;
  label: string;
  panels: [string, string, string];
}

const HERO_SCENES: ReelScene[] = [
  {
    id: "storefront-drinks",
    label: "Coffee HOLIC • Jomtien",
    panels: [
      "/assets/real/storefront.jpeg",
      "/assets/real/iced-matcha-latte-tray.jpg",
      "/assets/real/bar-counter-evening.jpg",
    ],
  },
  {
    id: "citrus-night",
    label: "Fresh Citrus & Night Lounge",
    panels: [
      "/assets/real/storefront-night.jpg",
      "/assets/real/fresh-orange-booster.jpg",
      "/assets/real/chain-lamp-lounge.jpg",
    ],
  },
  {
    id: "craft-spirits",
    label: "Day Slow Bar • Evening Bar",
    panels: [
      "/assets/real/glass-typography.jpg",
      "/assets/real/table-menu.jpg",
      "/assets/real/bar-shelf-night.jpg",
    ],
  },
];

const GOLD_MOTES = [
  { left: "18%", top: "75%", size: 4, dur: 7, delay: 0 },
  { left: "34%", top: "82%", size: 3, dur: 9, delay: 1.2 },
  { left: "52%", top: "68%", size: 5, dur: 8, delay: 0.6 },
  { left: "67%", top: "78%", size: 3, dur: 10, delay: 2.1 },
  { left: "81%", top: "72%", size: 4, dur: 7.5, delay: 1.5 },
  { left: "90%", top: "84%", size: 3, dur: 8.5, delay: 0.4 },
];

export default function Hero({ onOpenReservation }: HeroProps) {
  const { t } = useLanguage();
  const [sceneIndex, setSceneIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % HERO_SCENES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const currentScene = HERO_SCENES[sceneIndex];

  return (
    <section className="relative min-h-[92vh] sm:min-h-[96vh] flex items-center overflow-hidden bg-[#140B06] pt-20 pb-12 sm:pt-24 sm:pb-16">
      {/* Full-Bleed Animated Real-Photo Cinema Wall (Native Portrait Fit = Crystal Clear, Zero Cropping) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <AnimatePresence mode="sync">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
            className="absolute inset-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
          >
            {currentScene.panels.map((src, idx) => (
              <div
                key={`${currentScene.id}-${idx}`}
                className={`relative w-full h-full overflow-hidden ${
                  idx === 1 ? "hidden sm:block" : idx === 2 ? "hidden lg:block" : ""
                }`}
              >
                <motion.div
                  className="relative w-full h-full"
                  initial={{ scale: idx % 2 === 0 ? 1.0 : 1.08, y: idx % 2 === 0 ? 0 : -10 }}
                  animate={{ scale: idx % 2 === 0 ? 1.08 : 1.0, y: idx % 2 === 0 ? -12 : 0 }}
                  transition={{ duration: 6.5, ease: "easeInOut" }}
                >
                  <Image
                    src={src}
                    alt={`CoffeeHOLIC Pattaya - ${currentScene.label}`}
                    fill
                    priority={sceneIndex === 0}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 34vw"
                    className="object-cover object-center brightness-[0.95] contrast-[1.04] saturate-[1.06]"
                  />
                </motion.div>

                {/* Soft vertical feather blend between panels */}
                {idx > 0 && (
                  <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-[#140B06]/55 to-transparent pointer-events-none" />
                )}
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Left-Side Readability Scrim for Crisp Logo & Headline Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#140B06]/90 via-[#140B06]/50 to-[#140B06]/15 pointer-events-none" />

        {/* Subtle Top & Bottom Edge Vignettes */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#140B06]/75 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#140B06] via-[#140B06]/45 to-transparent pointer-events-none" />

        {/* Subtle Floating Golden Light Motes for Living Cinema Atmosphere */}
        {GOLD_MOTES.map((mote, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-[#FFD580]/55 blur-[1px]"
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
            }}
            animate={{
              y: [0, -90, -160],
              opacity: [0, 0.75, 0],
            }}
            transition={{
              duration: mote.dur,
              repeat: Infinity,
              ease: "easeOut",
              delay: mote.delay,
            }}
          />
        ))}
      </div>

      {/* Hero Content Layer */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 translate-y-0 sm:translate-y-2 lg:translate-y-4">
        <div className="max-w-2xl text-center lg:text-left flex flex-col items-center lg:items-start mx-auto lg:mx-0">
          {/* Interactive Logo Sign */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-3 sm:mb-5 max-w-full flex justify-center lg:justify-start"
          >
            <NeonSign size="large" align="left" />
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl text-[#FDF9F3] font-normal tracking-wide leading-[1.2] mb-4 sm:mb-6"
          >
            {t("hero.headline_prefix", "A Different Kind of")}{" "}
            <span className="italic font-light shimmer">
              {t("hero.headline_highlight", "Coffee Ritual.")}
            </span>
          </motion.h1>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="flex flex-wrap items-center gap-4 w-full sm:w-auto justify-center lg:justify-start"
          >
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              href="#collection"
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#8B5E33] via-[#D49B55] to-[#8B5E33] bg-[length:200%_auto] hover:bg-[position:right_center] text-[#FFF9F2] font-semibold text-xs uppercase tracking-[0.2em] transition-all duration-500 shadow-[0_6px_25px_rgba(212,155,85,0.4)] flex items-center justify-center gap-2 border border-[#F5C842]/40"
            >
              {t("hero.explore", "Explore Collection")}
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              href="#experience"
              className="px-7 py-3.5 rounded-full glass-luxury border border-[#C4A77D]/40 text-[#E8DBCE] hover:text-[#D49B55] hover:border-[#D49B55]/70 font-medium text-xs uppercase tracking-[0.15em] transition-all shadow-lg"
            >
              {t("hero.cafe_bar", "Cafe & Bar")}
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Live Scene Switcher Pill */}
      <div className="hidden sm:flex items-center gap-3 absolute bottom-6 right-6 z-20 px-4 py-2 rounded-full bg-[#190F09]/75 backdrop-blur-md border border-[#D49B55]/30 shadow-xl">
        <span className="w-2 h-2 rounded-full bg-[#FFA827] animate-pulse" />
        <span className="text-[11px] font-mono uppercase tracking-wider text-[#FDF9F3]/90">
          {currentScene.label}
        </span>
        <div className="flex items-center gap-1.5 pl-2 border-l border-white/15">
          {HERO_SCENES.map((scene, idx) => (
            <button
              key={scene.id}
              onClick={() => setSceneIndex(idx)}
              aria-label={`Show ${scene.label}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === sceneIndex
                  ? "w-5 bg-[#FFA827]"
                  : "w-1.5 bg-white/35 hover:bg-white/65"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
