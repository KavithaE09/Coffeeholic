"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NeonSign from "@/components/common/NeonSign";
import { useLanguage } from "@/context/LanguageContext";

interface HeroProps {
  onOpenReservation?: () => void;
}

export default function Hero({ onOpenReservation }: HeroProps) {
  const { t } = useLanguage();

  const heroVideos = [
    {
      id: "iced-barista",
      label: "Daily Dose of Iced",
      src: "/assets/videos/hero-iced-barista.mp4",
    },
    {
      id: "orange-ice",
      label: "Fresh Orange Booster",
      src: "/assets/videos/hero-orange-ice.mp4",
    },
    {
      id: "latte-art",
      label: "Signature Latte Art",
      src: "/assets/videos/hero-latte-art.mp4",
    },
    {
      id: "cocktail-ice",
      label: "Evening Botanical Bar",
      src: "/assets/videos/hero-cocktail-ice.mp4",
    },
    {
      id: "frappe-pour",
      label: "Fusion Frappe Pour",
      src: "/assets/videos/hero-frappe-pour.mp4",
    },
    {
      id: "cappuccino",
      label: "Artisan Cappuccino",
      src: "/assets/videos/hero-sparkling-cappuccino.mp4",
    },
  ];

  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  const handleNextVideo = useCallback(() => {
    setCurrentVideoIndex((prev) => (prev + 1) % heroVideos.length);
  }, [heroVideos.length]);

  // Automatically cycle to the next video every 6.5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      handleNextVideo();
    }, 6500);

    return () => clearInterval(interval);
  }, [handleNextVideo]);

  return (
    <section className="relative min-h-[88vh] sm:min-h-[92vh] flex items-center overflow-hidden bg-gradient-to-br from-[#160D08] via-[#261810] to-[#120A05] pt-24 pb-14 sm:pt-28 sm:pb-16">
      {/* Subtle Ambient Warm Glow Behind Content */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-[#D49B55]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Hero Content Layer (2-Column Editorial Layout) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Brand Sign, Headline & CTAs */}
          <div className="lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start">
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
              className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl text-[#FDF9F3] font-normal tracking-wide leading-[1.2] mb-5 sm:mb-7"
            >
              {t("hero.headline_prefix", "A Different Kind of")}{" "}
              <span className="italic font-light shimmer">
                {t("hero.headline_highlight", "Coffee Ritual.")}
              </span>
            </motion.h1>

            {/* Action Buttons with Caramel & Warm Brown Shades */}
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

          {/* Right Column: Razor-Sharp Full-Frame 16:9 Video Showcase */}
          <div className="lg:col-span-6 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-video w-full rounded-3xl overflow-hidden border border-[#D49B55]/40 shadow-[0_25px_60px_rgba(0,0,0,0.55),0_0_40px_rgba(212,155,85,0.18)] bg-[#140B06]"
            >
              <AnimatePresence mode="wait">
                <motion.video
                  key={heroVideos[currentVideoIndex].src}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: "easeInOut" }}
                  autoPlay
                  muted
                  playsInline
                  onEnded={handleNextVideo}
                  poster="/assets/real/storefront-entry.jpg"
                  className="w-full h-full object-cover object-center"
                >
                  <source src={heroVideos[currentVideoIndex].src} type="video/mp4" />
                </motion.video>
              </AnimatePresence>

              {/* Subtle bottom gradient only for the mood pill */}
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />

              {/* Live Drink Mood Selector Pill inside Video Frame */}
              <div className="flex items-center justify-between gap-3 absolute bottom-3.5 left-4 right-4 z-20">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#190F09]/80 backdrop-blur-md border border-[#D49B55]/35">
                  <span className="w-2 h-2 rounded-full bg-[#FFA827] animate-pulse" />
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#FDF9F3]">
                    {heroVideos[currentVideoIndex].label}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#190F09]/80 backdrop-blur-md border border-white/10">
                  {heroVideos.map((vid, idx) => (
                    <button
                      key={vid.id}
                      onClick={() => setCurrentVideoIndex(idx)}
                      aria-label={`Play ${vid.label}`}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === currentVideoIndex
                          ? "w-5 bg-[#FFA827]"
                          : "w-1.5 bg-white/35 hover:bg-white/65"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
