"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Star } from "lucide-react";
import MagneticButton from "@/components/common/MagneticButton";
import { useLanguage } from "@/context/LanguageContext";

interface HeroProps {
  onOpenReservation?: () => void;
}

interface HeroVideo {
  id: string;
  label: string;
  mp4: string;
  webm: string;
  poster: string;
  objectPos?: string;
}

const HERO_VIDEOS: HeroVideo[] = [
  {
    id: "latte-art",
    label: "Signature Latte Art",
    mp4: "/assets/videos/hero-latte-art.mp4",
    webm: "/assets/videos/hero-latte-art.webm",
    poster: "/assets/videos/posters/hero-latte-art.jpg",
    objectPos: "65% center",
  },
  {
    id: "iced-barista",
    label: "Daily Dose of Iced",
    mp4: "/assets/videos/hero-iced-barista.mp4",
    webm: "/assets/videos/hero-iced-barista.webm",
    poster: "/assets/videos/posters/hero-iced-barista.jpg",
    objectPos: "60% center",
  },
  {
    id: "orange-ice",
    label: "Fresh Orange Booster",
    mp4: "/assets/videos/hero-orange-ice.mp4",
    webm: "/assets/videos/hero-orange-ice.webm",
    poster: "/assets/videos/posters/hero-orange-ice.jpg",
    objectPos: "60% 42%",
  },
  {
    id: "cocktail-ice",
    label: "Evening Night Salon",
    mp4: "/assets/videos/hero-cocktail-ice.mp4",
    webm: "/assets/videos/hero-cocktail-ice.webm",
    poster: "/assets/videos/posters/hero-cocktail-ice.jpg",
    objectPos: "60% center",
  },
  {
    id: "cappuccino",
    label: "Artisan Cappuccino",
    mp4: "/assets/videos/hero-sparkling-cappuccino.mp4",
    webm: "/assets/videos/hero-sparkling-cappuccino.webm",
    poster: "/assets/videos/posters/hero-sparkling-cappuccino.jpg",
    objectPos: "60% center",
  },
];

export default function Hero({ onOpenReservation }: HeroProps) {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const desktopVideoRef = useRef<HTMLVideoElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    [desktopVideoRef.current, mobileVideoRef.current].forEach((vid) => {
      if (!vid) return;
      if (isInView) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [isInView, currentIndex]);

  useEffect(() => {
    if (!isInView || reducedMotion) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isInView, reducedMotion]);

  const currentVideo = HERO_VIDEOS[currentIndex];

  return (
    <section
      ref={sectionRef}
      style={{
        background: "linear-gradient(135deg, #6B4226 0%, #4A2E1C 45%, #2B1B12 100%)",
      }}
      className="relative min-h-[88vh] lg:min-h-[92vh] flex flex-col lg:flex-row lg:items-center text-[#FFF4E3] pt-24 sm:pt-28 lg:pt-0 pb-0 overflow-hidden"
    >
      {/* Subtle 5% lighter-brown coffee-bean grain texture */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: "radial-gradient(rgba(201, 138, 75, 0.055) 1.2px, transparent 0)",
          backgroundSize: "20px 20px",
        }}
        aria-hidden="true"
      />

      {/* Inline SVG ClipPaths: Desktop S-Curve Left Edge + Mobile Wavy Top Edge */}
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <clipPath id="hero-wave-desktop" clipPathUnits="objectBoundingBox">
            <path d="M0.34,0 L1,0 L1,1 L0.16,1 C0.06,1 0,0.94 0.04,0.86 C0.09,0.76 0.20,0.72 0.24,0.60 C0.28,0.48 0.20,0.36 0.26,0.22 C0.29,0.12 0.31,0.05 0.34,0 Z">
              {!reducedMotion && (
                <animate
                  attributeName="d"
                  dur="11s"
                  repeatCount="indefinite"
                  values="
                    M0.34,0 L1,0 L1,1 L0.16,1 C0.06,1 0,0.94 0.04,0.86 C0.09,0.76 0.20,0.72 0.24,0.60 C0.28,0.48 0.20,0.36 0.26,0.22 C0.29,0.12 0.31,0.05 0.34,0 Z;
                    M0.31,0 L1,0 L1,1 L0.18,1 C0.08,1 0.02,0.94 0.06,0.85 C0.11,0.75 0.22,0.70 0.25,0.57 C0.28,0.44 0.18,0.34 0.24,0.20 C0.27,0.11 0.29,0.04 0.31,0 Z;
                    M0.34,0 L1,0 L1,1 L0.16,1 C0.06,1 0,0.94 0.04,0.86 C0.09,0.76 0.20,0.72 0.24,0.60 C0.28,0.48 0.20,0.36 0.26,0.22 C0.29,0.12 0.31,0.05 0.34,0 Z
                  "
                />
              )}
            </path>
          </clipPath>

          <clipPath id="hero-wave-mobile" clipPathUnits="objectBoundingBox">
            <path d="M0,0.12 C0.22,0.02 0.42,0.17 0.65,0.08 C0.82,0.01 0.92,0.07 1,0.04 L1,1 L0,1 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* DESKTOP: Full-Bleed Right Video Panel (top:0, right:0, bottom:0, ~58vw, curved left S-edge) */}
      <div
        className="hidden lg:block absolute top-0 right-0 bottom-0 w-[58vw] z-10 pointer-events-none"
        style={{ filter: "drop-shadow(-18px 0 36px rgba(201, 138, 75, 0.22))" }}
      >
        <div
          data-no-cursor="true"
          className="relative w-full h-full overflow-hidden bg-[#2B1B12] pointer-events-auto"
          style={{ clipPath: "url(#hero-wave-desktop)" }}
        >
          <AnimatePresence mode="wait">
            <motion.video
              ref={desktopVideoRef}
              key={currentVideo.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={currentVideo.poster}
              style={{ objectPosition: currentVideo.objectPos || "60% center" }}
              className="w-full h-full object-cover"
            >
              <source src={currentVideo.webm} type="video/webm" />
              <source src={currentVideo.mp4} type="video/mp4" />
            </motion.video>
          </AnimatePresence>

          {/* Clean Drink-Name Pill (28px above marquee strip, centered in visible video area) */}
          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % HERO_VIDEOS.length)}
            className="absolute bottom-7 left-[58%] -translate-x-1/2 z-20 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#1E120B]/70 backdrop-blur-md border border-white/15 shadow-lg whitespace-nowrap cursor-pointer hover:bg-[#1E120B]/90 transition-colors"
            aria-label="Next drink video"
          >
            <span className="w-2 h-2 rounded-full bg-[#FFC629]" />
            <span className="text-xs font-medium tracking-wide text-[#FFF4E3]">
              {currentVideo.label}
            </span>
          </button>
        </div>

        {/* Glass Card: "5.0 Google Verified" overlapping curved left edge at ~22% from top */}
        <motion.div
          animate={reducedMotion ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex items-center gap-3 absolute top-[22%] left-[17%] px-4 py-3 rounded-2xl bg-[#1E120B]/80 backdrop-blur-md border border-[#FFF4E3]/25 shadow-[0_14px_32px_rgba(0,0,0,0.4)] z-30 pointer-events-auto"
        >
          <div className="w-9 h-9 rounded-xl bg-[#FFC629]/20 flex items-center justify-center text-[#FFC629]">
            <Star className="w-4 h-4 fill-[#FFC629] text-[#FFC629]" />
          </div>
          <div>
            <p className="text-sm font-bold text-[#FFF4E3] leading-none">5.0 ★</p>
            <p className="text-xs text-[#FFF4E3]/80 mt-0.5">
              {t("hero.google_verified", "Google Verified")}
            </p>
          </div>
        </motion.div>
      </div>

      {/* LEFT CONTENT COLUMN (~42% width on desktop, vertically centered) */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-20 lg:py-24">
        <div className="w-full lg:w-[42%] min-w-0 text-center lg:text-left flex flex-col items-center lg:items-start">
          {/* Clean 2-Line Editorial Headline */}
          <h1 className="font-serif text-[2rem] sm:text-[2.75rem] lg:text-[2.95rem] xl:text-[3.45rem] font-semibold tracking-tight text-[#FFF4E3] leading-[1.1] mb-5 w-full">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="block sm:whitespace-nowrap"
              >
                {t("hero.headline_prefix", "A Different Kind of")}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                <span className="italic font-medium bg-[linear-gradient(135deg,#E3A86B_0%,#C98A4B_100%)] bg-clip-text text-transparent">
                  {t("hero.headline_coffee", "Coffee")}
                </span>{" "}
                {t("hero.headline_ritual", "Ritual.")}
              </motion.span>
            </span>
          </h1>

          {/* Short 2-line Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="text-sm sm:text-base text-[#FFF4E3]/80 max-w-md leading-relaxed line-clamp-2 mb-7"
          >
            {t(
              "hero.subtext",
              "Artisanal single-origin brews and fresh citrus infusions by day, intimate botanical cocktails after dusk."
            )}
          </motion.p>

          {/* Action Buttons + Circular Watch Video */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 sm:gap-4"
          >
            <a href="#collection" className="inline-block">
              <MagneticButton className="px-7 py-3.5 rounded-full bg-[linear-gradient(135deg,#C98A4B_0%,#8A5330_100%)] text-white font-semibold text-xs uppercase tracking-[0.16em] shadow-[0_10px_26px_-4px_rgba(201,138,75,0.35)] hover:brightness-105 hover:-translate-y-0.5 transition-all cursor-pointer">
                {t("hero.explore", "Explore Collection")}
              </MagneticButton>
            </a>

            <a
              href="#experience"
              className="px-6 py-3.5 rounded-full border border-[#FFF4E3]/65 hover:border-[#FFF4E3] text-[#FFF4E3] hover:bg-[#FFF4E3]/10 font-medium text-xs uppercase tracking-[0.15em] transition-all bg-transparent"
            >
              {t("hero.cafe_bar", "Cafe & Bar")}
            </a>

            <a
              href="#motion"
              className="inline-flex items-center gap-2.5 pl-1 pr-3 py-1.5 rounded-full group text-[#FFF4E3] hover:text-[#E3A86B] transition-colors"
              aria-label="Watch Video"
            >
              <span className="w-10 h-10 rounded-full border border-[#FFF4E3]/65 group-hover:border-[#E3A86B] group-hover:bg-[#E3A86B] group-hover:text-[#1E120B] flex items-center justify-center transition-all">
                <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />
              </span>
              <span className="text-xs font-medium tracking-wide">
                {t("hero.watch_video", "Watch Video")}
              </span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* MOBILE (< 1024px): Full-width 60vh video panel below text with wavy top edge */}
      <div className="lg:hidden relative w-full h-[60vh] min-h-[360px] mt-8 z-10">
        <div
          data-no-cursor="true"
          className="relative w-full h-full overflow-hidden bg-[#2B1B12]"
          style={{ clipPath: "url(#hero-wave-mobile)" }}
        >
          <AnimatePresence mode="wait">
            <motion.video
              ref={mobileVideoRef}
              key={`mob-${currentVideo.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={currentVideo.poster}
              className="w-full h-full object-cover object-center"
            >
              <source src={currentVideo.webm} type="video/webm" />
              <source src={currentVideo.mp4} type="video/mp4" />
            </motion.video>
          </AnimatePresence>

          <button
            onClick={() => setCurrentIndex((prev) => (prev + 1) % HERO_VIDEOS.length)}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E120B]/70 backdrop-blur-md border border-white/15 shadow-lg whitespace-nowrap cursor-pointer"
            aria-label="Next drink video"
          >
            <span className="w-2 h-2 rounded-full bg-[#FFC629]" />
            <span className="text-xs font-medium tracking-wide text-[#FFF4E3]">
              {currentVideo.label}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
