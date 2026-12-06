"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { Play, Star, ArrowUpRight } from "lucide-react";
import MagneticButton from "@/components/common/MagneticButton";
import CafeDoodlesBg from "@/components/common/CafeDoodlesBg";
import HeroCoffeeBeans from "@/components/common/HeroCoffeeBeans";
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
    objectPos: "center center",
  },
  {
    id: "iced-barista",
    label: "Daily Dose of Iced",
    mp4: "/assets/videos/hero-iced-barista.mp4",
    webm: "/assets/videos/hero-iced-barista.webm",
    poster: "/assets/videos/posters/hero-iced-barista.jpg",
    objectPos: "center center",
  },
  {
    id: "orange-ice",
    label: "Fresh Orange Booster",
    mp4: "/assets/videos/hero-orange-ice.mp4",
    webm: "/assets/videos/hero-orange-ice.webm",
    poster: "/assets/videos/posters/hero-orange-ice.jpg",
    objectPos: "center 40%",
  },
  {
    id: "cocktail-ice",
    label: "Evening Night Salon",
    mp4: "/assets/videos/hero-cocktail-ice.mp4",
    webm: "/assets/videos/hero-cocktail-ice.webm",
    poster: "/assets/videos/posters/hero-cocktail-ice.jpg",
    objectPos: "center center",
  },
  {
    id: "cappuccino",
    label: "Artisan Cappuccino",
    mp4: "/assets/videos/hero-sparkling-cappuccino.mp4",
    webm: "/assets/videos/hero-sparkling-cappuccino.webm",
    poster: "/assets/videos/posters/hero-sparkling-cappuccino.jpg",
    objectPos: "center center",
  },
];

function CustomerAvatarSvg({ bg, tone, hair }: { bg: string; tone: string; hair: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className="w-full h-full" aria-hidden="true">
      <rect width="36" height="36" fill={bg} />
      <path d="M9 17 C9 9, 27 9, 27 17 C27 13, 9 13, 9 17 Z" fill={hair} />
      <circle cx="18" cy="15.5" r="5.5" fill={tone} />
      <path d="M7 36 C7 27, 29 27, 29 36 Z" fill={hair} />
    </svg>
  );
}

const AVATAR_SPECS = [
  { bg: "#6B4226", tone: "#F2C6A0", hair: "#2B1B12" },
  { bg: "#8A5330", tone: "#E0AC80", hair: "#1E120B" },
  { bg: "#4A2E1C", tone: "#F7D9BC", hair: "#6B4226" },
];

export default function Hero({ onOpenReservation }: HeroProps) {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [spotlightActive, setSpotlightActive] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const desktopVideoRef = useRef<HTMLVideoElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);

  // Normalized mouse coordinates (-0.5..0.5) for doodle parallax
  const rawParallaxX = useMotionValue(0);
  const rawParallaxY = useMotionValue(0);
  const smoothParallaxX = useSpring(rawParallaxX, { stiffness: 90, damping: 24 });
  const smoothParallaxY = useSpring(rawParallaxY, { stiffness: 90, damping: 24 });

  // Pixel coordinates inside hero left zone for subtle cream spotlight
  const rawSpotX = useMotionValue(260);
  const rawSpotY = useMotionValue(320);
  const smoothSpotX = useSpring(rawSpotX, { stiffness: 120, damping: 28 });
  const smoothSpotY = useSpring(rawSpotY, { stiffness: 120, damping: 28 });

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setIsFinePointer(window.matchMedia("(pointer: fine)").matches);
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

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isFinePointer || reducedMotion || !isInView || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;

    // Restrict spotlight & parallax tracking to the left half area
    const inLeftArea = rect.width < 1024 || relX <= rect.width * 0.54;
    if (inLeftArea) {
      rawParallaxX.set(relX / Math.max(rect.width * 0.54, 1) - 0.5);
      rawParallaxY.set(relY / Math.max(rect.height, 1) - 0.5);
      rawSpotX.set(relX);
      rawSpotY.set(relY);
      if (!spotlightActive) setSpotlightActive(true);
    } else if (spotlightActive) {
      setSpotlightActive(false);
    }
  };

  const handleHeroMouseLeave = () => {
    rawParallaxX.set(0);
    rawParallaxY.set(0);
    setSpotlightActive(false);
  };

  const currentVideo = HERO_VIDEOS[currentIndex];
  const pausedClass = !isInView || reducedMotion ? "anim-paused" : "";

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      style={{
        background: "linear-gradient(135deg, #6B4226 0%, #4A2E1C 50%, #231409 100%)",
      }}
      className="relative min-h-[88vh] lg:min-h-[700px] lg:h-[94vh] lg:max-h-[960px] flex flex-col lg:flex-row lg:items-center text-[#FFF4E3] pt-24 sm:pt-28 lg:pt-0 pb-10 lg:pb-0 overflow-hidden"
    >
      {/* DEPTH LAYER 2: 3 Aurora Orbs (caramel #C98A4B, amber #E3A86B, mocha #8A5330), blur 100px, paused offscreen */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
        {/* Glow behind headline */}
        <div
          className={`animate-aurora-a ${pausedClass} absolute top-[20%] left-[4%] w-[440px] h-[440px] rounded-full blur-[100px] opacity-[0.42]`}
          style={{ background: "radial-gradient(circle, #E3A86B 0%, rgba(201,138,75,0) 70%)" }}
        />
        {/* Warm mocha depth bottom-left */}
        <div
          className={`animate-aurora-b ${pausedClass} absolute -bottom-24 -left-16 w-[480px] h-[480px] rounded-full blur-[100px] opacity-[0.48]`}
          style={{ background: "radial-gradient(circle, #8A5330 0%, rgba(138,83,48,0) 72%)" }}
        />
        {/* Caramel bridge orb flowing toward arch edge */}
        <div
          className={`animate-aurora-c ${pausedClass} absolute top-[18%] left-[38%] w-[400px] h-[400px] rounded-full blur-[100px] opacity-[0.38]`}
          style={{ background: "radial-gradient(circle, #C98A4B 0%, rgba(201,138,75,0) 70%)" }}
        />
      </div>

      {/* DEPTH LAYER 3: Soft radial vignette (edges rgba(0,0,0,0.35)) + 5% Film Grain Noise */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background: "radial-gradient(ellipse 85% 85% at 45% 50%, transparent 38%, rgba(0,0,0,0.35) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="hero-film-grain absolute inset-0 opacity-[0.05] pointer-events-none z-[1]"
        aria-hidden="true"
      />

      {/* DEPTH LAYER 4: Diagonal Warm Sunlight Beam from top-left (opacity 0.12) */}
      <div
        aria-hidden="true"
        className="absolute -top-36 -left-24 w-[76vw] max-w-[960px] h-[420px] rotate-[24deg] origin-top-left pointer-events-none z-[2] opacity-[0.12] blur-[18px]"
        style={{
          background:
            "linear-gradient(90deg, rgba(255,244,227,0.85) 0%, rgba(227,168,107,0.55) 45%, rgba(227,168,107,0) 92%)",
        }}
      />

      {/* MOUSE SPOTLIGHT (cream 8% opacity within left area only, desktop fine pointers) */}
      {isFinePointer && !reducedMotion && (
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 left-0 w-[54%] overflow-hidden pointer-events-none z-[2]"
        >
          <motion.div
            style={{
              x: smoothSpotX,
              y: smoothSpotY,
              background:
                "radial-gradient(circle, rgba(255,244,227,0.08) 0%, rgba(255,244,227,0.02) 45%, transparent 70%)",
            }}
            animate={{ opacity: spotlightActive ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className="w-[520px] h-[520px] -ml-[260px] -mt-[260px] rounded-full"
          />
        </div>
      )}

      {/* REUSABLE SKETCHBOOK DOODLE ART LAYER (perimeter-placed, self-draw, float, mouse parallax) */}
      <CafeDoodlesBg
        variant="hero"
        tone="dark"
        isPaused={!isInView}
        reducedMotion={reducedMotion}
        mouseX={isFinePointer && !reducedMotion ? smoothParallaxX : undefined}
        mouseY={isFinePointer && !reducedMotion ? smoothParallaxY : undefined}
      />

      {/* GIANT OUTLINED WATERMARK "COFFEEHOLIC" behind text (18vw, 1px cream 6%, cropped left, 60s drift) */}
      <div
        aria-hidden="true"
        className="hidden sm:flex absolute inset-y-0 left-0 w-full lg:w-[55%] items-center overflow-hidden pointer-events-none select-none z-[4]"
      >
        <div
          style={{
            color: "transparent",
            WebkitTextFillColor: "transparent",
            WebkitTextStroke: "1px rgba(255, 244, 227, 0.06)",
          }}
          className={`hero-watermark-track ${pausedClass} font-serif font-bold uppercase text-[18vw] leading-none tracking-tight whitespace-nowrap -ml-[6vw]`}
        >
          COFFEEHOLIC&nbsp;&nbsp;COFFEEHOLIC
        </div>
      </div>

      {/* FLOATING 3D SVG COFFEE BEANS (bottom-left + crossing left arch edge) */}
      <HeroCoffeeBeans isPaused={!isInView} reducedMotion={reducedMotion} />

      {/* FLOATING GLASS "SIGNATURE DRINK" MINI CARD (left shoulder of arch, clear of headline) */}
      <motion.button
        type="button"
        data-no-cursor="true"
        onClick={() => setCurrentIndex((prev) => (prev + 1) % HERO_VIDEOS.length)}
        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.45, ease: "easeOut" }}
        whileHover={reducedMotion ? undefined : { y: -3 }}
        aria-label={`Next signature drink: ${currentVideo.label}`}
        className="hidden lg:flex items-center gap-3 absolute top-[128px] xl:top-[146px] right-[calc(40px+min(49vw,780px)-170px)] xl:right-[calc(40px+min(49vw,780px)-220px)] z-30 p-2 pr-3.5 rounded-2xl bg-[#FFF4E3]/10 backdrop-blur-[16px] border border-[#FFF4E3]/[0.18] shadow-[0_14px_34px_rgba(0,0,0,0.28)] cursor-pointer hover:bg-[#FFF4E3]/[0.14] transition-colors"
      >
        <div className="relative w-11 h-11 rounded-xl overflow-hidden shrink-0 border border-[#FFF4E3]/20 bg-[#231409]">
          <img
            src={currentVideo.poster}
            alt={currentVideo.label}
            className="w-full h-full object-cover"
          />
        </div>
        <span className="text-xs xl:text-[13px] font-medium text-[#FFF4E3] whitespace-nowrap drop-shadow-[0_1px_3px_rgba(0,0,0,0.55)]">
          {currentVideo.label}
        </span>
        <span className="w-6 h-6 rounded-full bg-[#C98A4B]/35 text-[#E3A86B] flex items-center justify-center shrink-0">
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </motion.button>

      {/* DESKTOP RIGHT ARCH VIDEO PANEL — FINAL & UNCHANGED */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        style={{
          filter: "drop-shadow(0 30px 60px rgba(0,0,0,0.35)) drop-shadow(0 0 42px rgba(201,138,75,0.25))",
        }}
        className="hidden lg:block absolute top-[90px] right-[40px] bottom-[90px] w-[49vw] max-w-[780px] z-10"
      >
        {/* Clean Arch Container */}
        <div
          data-no-cursor="true"
          style={{
            borderRadius: "clamp(180px, 26vw, 480px) 32px 32px 32px",
          }}
          className="relative w-full h-full overflow-hidden bg-[#2B1B12]"
        >
          <img
            src={currentVideo.poster}
            alt={currentVideo.label}
            style={{ objectPosition: currentVideo.objectPos || "center center" }}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <AnimatePresence initial={false} mode="sync">
            <motion.video
              ref={desktopVideoRef}
              key={currentVideo.id}
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={currentVideo.poster}
              style={{ objectPosition: currentVideo.objectPos || "center center" }}
              className="absolute inset-0 z-10 w-full h-full object-cover"
            >
              <source src={currentVideo.webm} type="video/webm" />
              <source src={currentVideo.mp4} type="video/mp4" />
            </motion.video>
          </AnimatePresence>

          {/* Clean Drink-Name Pill centered 24px above bottom edge */}
          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => (prev + 1) % HERO_VIDEOS.length)}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#1E120B]/70 backdrop-blur-md border border-white/15 shadow-lg whitespace-nowrap cursor-pointer hover:bg-[#1E120B]/90 transition-colors"
            aria-label="Next drink video"
          >
            <span className="w-2 h-2 rounded-full bg-[#FFC629]" />
            <span className="text-xs font-medium tracking-wide text-[#FFF4E3]">
              {currentVideo.label}
            </span>
          </button>
        </div>

        {/* Glass Card: "5.0 Google Verified" overlapping panel's left edge at 62% from top */}
        <motion.div
          animate={reducedMotion || !isInView ? { y: 0 } : { y: [0, -6, 0] }}
          transition={{ duration: 4.5, repeat: reducedMotion || !isInView ? 0 : Infinity, ease: "easeInOut" }}
          className="flex items-center gap-3 absolute top-[62%] -left-6 xl:-left-10 -translate-y-1/2 px-4 py-3 rounded-2xl bg-[#1E120B]/85 backdrop-blur-md border border-[#FFF4E3]/25 shadow-[0_14px_32px_rgba(0,0,0,0.4)] z-30"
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
      </motion.div>

      {/* LEFT CONTENT COLUMN (~44% width, completely clear of doodles & arch) */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-20" data-no-cursor="true">
        <div className="w-full lg:w-[44%] min-w-0 text-center lg:text-left flex flex-col items-center lg:items-start">
          {/* Editorial 2-Line Headline: 0.08s stagger line mask reveal + Coffee shimmer + hand-drawn SVG brush underline */}
          <h1 className="font-serif text-[1.75rem] sm:text-[2.75rem] lg:text-[2.85rem] xl:text-[3.35rem] font-semibold tracking-tight text-[#FFF4E3] leading-[1.1] mb-6 w-full">
            <span className="block overflow-hidden">
              <motion.span
                initial={reducedMotion ? false : { y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.68, delay: 0, ease: [0.22, 1, 0.36, 1] }}
                className="block sm:whitespace-nowrap"
              >
                {t("hero.headline_prefix", "A Different Kind of")}
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-3 -mb-3">
              <motion.span
                initial={reducedMotion ? false : { y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="block"
              >
                <span className="relative inline-block pr-1">
                  <span className={`italic font-medium coffee-shimmer-text ${pausedClass}`}>
                    {t("hero.headline_coffee", "Coffee")}
                  </span>
                  <svg
                    viewBox="0 0 180 22"
                    fill="none"
                    className="absolute -bottom-2 left-0 w-full h-3.5 pointer-events-none overflow-visible"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="coffeeBrushGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#C98A4B" />
                        <stop offset="55%" stopColor="#E3A86B" />
                        <stop offset="100%" stopColor="#8A5330" />
                      </linearGradient>
                    </defs>
                    <motion.path
                      d="M4 14 C46 5, 118 4, 174 12"
                      stroke="url(#coffeeBrushGrad)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.75, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
                    />
                    <motion.path
                      d="M28 18 C72 12, 128 11, 166 16"
                      stroke="#E3A86B"
                      strokeOpacity="0.55"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.6, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                </span>{" "}
                {t("hero.headline_ritual", "Ritual.")}
              </motion.span>
            </span>
          </h1>

          {/* Max 2-line Subtext, line-height 1.7, rgba(255,244,227,0.82) */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="text-sm sm:text-base text-[#FFF4E3]/[0.82] max-w-md leading-[1.7] line-clamp-2 mb-7"
          >
            {t(
              "hero.subtext",
              "Artisanal single-origin brews and fresh citrus infusions by day, intimate botanical cocktails after dusk."
            )}
          </motion.p>

          {/* All Three Action Buttons on ONE Single Row (Magnetic hover on first two) */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.26 }}
            className="flex flex-wrap lg:flex-nowrap items-center justify-center lg:justify-start gap-3 lg:gap-2.5 xl:gap-4"
          >
            <MagneticButton
              href="#collection"
              data-no-cursor="true"
              className="px-4 lg:px-3.5 xl:px-5 py-3 lg:py-2.5 xl:py-3 rounded-full bg-[linear-gradient(135deg,#C98A4B_0%,#8A5330_100%)] text-white font-semibold text-xs lg:text-[11px] xl:text-xs uppercase tracking-[0.12em] xl:tracking-[0.14em] shadow-[0_10px_26px_-4px_rgba(201,138,75,0.38)] hover:shadow-[0_14px_34px_-2px_rgba(227,168,107,0.55)] hover:brightness-105 cursor-pointer whitespace-nowrap shrink-0"
            >
              {t("hero.explore", "Explore Collection")}
            </MagneticButton>

            <MagneticButton
              href="#experience"
              data-no-cursor="true"
              className="px-4 lg:px-3.5 xl:px-5 py-3 lg:py-2.5 xl:py-3 rounded-full border border-[#FFF4E3]/65 hover:border-[#FFF4E3] text-[#FFF4E3] hover:bg-[#FFF4E3]/10 hover:shadow-[0_10px_28px_-4px_rgba(255,244,227,0.22)] font-medium text-xs lg:text-[11px] xl:text-xs uppercase tracking-[0.11em] xl:tracking-[0.13em] bg-transparent cursor-pointer whitespace-nowrap shrink-0"
            >
              {t("hero.cafe_bar", "Cafe & Bar")}
            </MagneticButton>

            <a
              href="#motion"
              data-no-cursor="true"
              className="inline-flex items-center gap-2 pr-1 py-1 rounded-full group text-[#FFF4E3] hover:text-[#E3A86B] transition-colors whitespace-nowrap shrink-0"
              aria-label="Watch Video"
            >
              <span className="w-9 h-9 lg:w-8 lg:h-8 xl:w-9 xl:h-9 rounded-full border border-[#FFF4E3]/65 group-hover:border-[#E3A86B] group-hover:bg-[#E3A86B] group-hover:text-[#1E120B] flex items-center justify-center transition-all shrink-0">
                <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />
              </span>
              <span className="text-xs lg:text-[11px] xl:text-xs font-medium tracking-wide">
                {t("hero.watch_video", "Watch Video")}
              </span>
            </a>
          </motion.div>

          {/* Social Proof Single Row: 3 overlapping avatars + 5 gold stars + "10K+ happy customers" */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36 }}
            className="mt-6 flex items-center justify-center lg:justify-start gap-3 flex-wrap sm:flex-nowrap"
          >
            <div className="flex items-center -space-x-2 shrink-0" aria-hidden="true">
              {AVATAR_SPECS.map((av, idx) => (
                <div
                  key={idx}
                  className="w-8 h-8 rounded-full border-2 border-[#3A2213] overflow-hidden shadow-md"
                >
                  <CustomerAvatarSvg bg={av.bg} tone={av.tone} hair={av.hair} />
                </div>
              ))}
            </div>
            <div className="flex items-center gap-0.5 shrink-0" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#FFC629] text-[#FFC629]" />
              ))}
            </div>
            <span className="text-[14px] font-medium text-[#FFF4E3] whitespace-nowrap">
              {t("hero.social_proof", "10K+ happy customers")}
            </span>
          </motion.div>
        </div>
      </div>

      {/* THIN VERTICAL SCROLL INDICATOR at bottom-left (only micro-label allowed) */}
      <a
        href="#about"
        data-no-cursor="true"
        aria-label="Scroll to Philosophy"
        className="hidden lg:flex flex-col items-center gap-2.5 absolute bottom-6 left-8 z-20 group"
      >
        <div className="relative w-px h-10 bg-[#FFF4E3]/25">
          <span
            className={`block w-1.5 h-1.5 -ml-[2.5px] rounded-full bg-[#E3A86B] shadow-[0_0_8px_rgba(227,168,107,0.8)] ${
              reducedMotion ? "translate-y-[16px]" : "scroll-dot-anim"
            } ${pausedClass}`}
          />
        </div>
        <span className="text-[10px] tracking-[0.26em] uppercase text-[#FFF4E3]/70 group-hover:text-[#FFF4E3] transition-colors">
          SCROLL
        </span>
      </a>

      {/* MOBILE (< 1024px): Clean Arch Video Panel below text */}
      <div className="lg:hidden relative w-full px-4 mt-8 z-10">
        <div
          data-no-cursor="true"
          style={{
            borderRadius: "150px 24px 24px 24px",
            filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.35))",
          }}
          className="relative w-full h-[52vh] min-h-[320px] overflow-hidden bg-[#2B1B12]"
        >
          <img
            src={currentVideo.poster}
            alt={currentVideo.label}
            style={{ objectPosition: currentVideo.objectPos || "center center" }}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <AnimatePresence initial={false} mode="sync">
            <motion.video
              ref={mobileVideoRef}
              key={`mob-${currentVideo.id}`}
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: "easeInOut" }}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              poster={currentVideo.poster}
              style={{ objectPosition: currentVideo.objectPos || "center center" }}
              className="absolute inset-0 z-10 w-full h-full object-cover"
            >
              <source src={currentVideo.webm} type="video/webm" />
              <source src={currentVideo.mp4} type="video/mp4" />
            </motion.video>
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setCurrentIndex((prev) => (prev + 1) % HERO_VIDEOS.length)}
            className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E120B]/75 backdrop-blur-md border border-white/15 shadow-lg whitespace-nowrap cursor-pointer"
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