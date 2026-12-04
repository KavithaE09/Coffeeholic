"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Play, Star, Coffee, Clock, Sparkles } from "lucide-react";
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

function CountUpNumber({
  end,
  decimals = 0,
  suffix = "",
}: {
  end: number;
  decimals?: number;
  suffix?: string;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVal(end);
      return;
    }
    const duration = 1200;
    const start = performance.now();
    let raf: number;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(end * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end]);

  return (
    <span>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function Hero({ onOpenReservation }: HeroProps) {
  const { t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Mouse-move tilt for desktop only
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);

  // Pause video when Hero is offscreen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isInView) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isInView, currentIndex]);

  // Auto-advance carousel every 6 seconds
  useEffect(() => {
    if (!isInView) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_VIDEOS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isInView]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const currentVideo = HERO_VIDEOS[currentIndex];

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#FBF3E7] bg-paper-grain text-[#2B1B12] pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 overflow-x-hidden"
    >
      {/* Inline SVG Organic Morphing Blob ClipPath */}
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <clipPath id="hero-organic-blob" clipPathUnits="objectBoundingBox">
            <path d="M0.16,0.1 C0.31,0.01 0.63,-0.02 0.82,0.08 C0.99,0.17 1.02,0.44 0.96,0.68 C0.9,0.91 0.72,1.02 0.44,0.98 C0.18,0.95 -0.02,0.82 0.01,0.56 C0.03,0.34 0.04,0.18 0.16,0.1 Z">
              <animate
                attributeName="d"
                dur="10s"
                repeatCount="indefinite"
                values="
                  M0.16,0.1 C0.31,0.01 0.63,-0.02 0.82,0.08 C0.99,0.17 1.02,0.44 0.96,0.68 C0.9,0.91 0.72,1.02 0.44,0.98 C0.18,0.95 -0.02,0.82 0.01,0.56 C0.03,0.34 0.04,0.18 0.16,0.1 Z;
                  M0.2,0.06 C0.38,-0.01 0.68,0.02 0.86,0.13 C1.01,0.23 1.0,0.52 0.93,0.74 C0.86,0.95 0.65,1.01 0.39,0.96 C0.14,0.91 -0.01,0.74 0.02,0.49 C0.05,0.28 0.07,0.12 0.2,0.06 Z;
                  M0.14,0.13 C0.29,0.02 0.59,-0.01 0.79,0.09 C0.98,0.19 1.02,0.46 0.95,0.7 C0.88,0.92 0.7,1.01 0.42,0.97 C0.17,0.93 -0.02,0.8 0.01,0.53 C0.04,0.32 0.03,0.22 0.14,0.13 Z;
                  M0.16,0.1 C0.31,0.01 0.63,-0.02 0.82,0.08 C0.99,0.17 1.02,0.44 0.96,0.68 C0.9,0.91 0.72,1.02 0.44,0.98 C0.18,0.95 -0.02,0.82 0.01,0.56 C0.03,0.34 0.04,0.18 0.16,0.1 Z
                "
              />
            </path>
          </clipPath>
        </defs>
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Split Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT COLUMN: Editorial Headline, Subtext & CTAs */}
          <div className="lg:col-span-6 min-w-0 text-center lg:text-left flex flex-col items-center lg:items-start">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E9D8C0]/75 border border-[#B8743A]/25 text-[11px] font-mono uppercase tracking-[0.2em] text-[#B8743A] font-semibold mb-5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFC629]" />
              <span>{t("hero.eyebrow", "Cafe & Bar • Pattaya")}</span>
            </motion.div>

            {/* Staggered Word-Mask Serif Headline */}
            <h1 className="font-serif text-[2.1rem] sm:text-5xl lg:text-6xl xl:text-[4.25rem] font-semibold tracking-tight text-[#2B1B12] leading-[1.1] mb-5 w-full">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="block"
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
                  <span className="italic font-normal text-[#B8743A]">
                    {t("hero.headline_coffee", "Coffee")}
                  </span>{" "}
                  {t("hero.headline_ritual", "Ritual.")}
                </motion.span>
              </span>
            </h1>

            {/* Short Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="text-sm sm:text-base text-[#644C3D] max-w-lg leading-relaxed mb-7"
            >
              {t(
                "hero.subtext",
                "Artisanal single-origin brews, ceremonial Kyoto matcha, and fresh citrus infusions by day — intimate botanical cocktails and night salon vibes after dusk in Jomtien, Pattaya."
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
                <MagneticButton className="px-7 py-3.5 rounded-full bg-[#B8743A] hover:bg-[#9B5D28] text-white font-semibold text-xs uppercase tracking-[0.16em] transition-all shadow-[0_10px_25px_rgba(184,116,58,0.3)] cursor-pointer">
                  {t("hero.explore", "Explore Collection")}
                </MagneticButton>
              </a>

              <a
                href="#experience"
                className="px-6 py-3.5 rounded-full border border-[#2B1B12]/25 hover:border-[#B8743A] text-[#2B1B12] hover:text-[#B8743A] font-medium text-xs uppercase tracking-[0.15em] transition-all bg-[#FFFDF9]/70"
              >
                {t("hero.cafe_bar", "Cafe & Bar")}
              </a>

              <a
                href="#motion"
                className="inline-flex items-center gap-2.5 pl-1 pr-3 py-1.5 rounded-full group text-[#2B1B12] hover:text-[#B8743A] transition-colors"
                aria-label="Watch Video"
              >
                <span className="w-10 h-10 rounded-full border border-[#2B1B12]/30 group-hover:border-[#B8743A] group-hover:bg-[#B8743A] group-hover:text-white flex items-center justify-center transition-all shadow-sm">
                  <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />
                </span>
                <span className="text-xs font-medium tracking-wide">
                  {t("hero.watch_video", "Watch Video")}
                </span>
              </a>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Organic Morphing Blob Video Showcase */}
          <div
            className="lg:col-span-6 min-w-0 relative flex items-center justify-center"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            {/* Soft Latte Backing Halo (behind blob, not over video) */}
            <div
              className="absolute w-[88%] h-[88%] rounded-full bg-[#E9D8C0]/70 -z-10 translate-x-4 translate-y-4"
              style={{ clipPath: "url(#hero-organic-blob)" }}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ rotateX, rotateY, transformPerspective: 1000 }}
              className="relative w-full max-w-[560px] aspect-[4/3] sm:aspect-[16/12]"
            >
              {/* Clipped Crystal-Clear Video Container (NO blur, NO dark scrim, NO zoom > 1.05) */}
              <div
                className="relative w-full h-full overflow-hidden bg-[#E9D8C0] shadow-[0_24px_60px_rgba(43,27,18,0.18)]"
                style={{ clipPath: "url(#hero-organic-blob)" }}
              >
                <AnimatePresence mode="wait">
                  <motion.video
                    ref={videoRef}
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
                    style={{ objectPosition: currentVideo.objectPos || "center center" }}
                    className="w-full h-full object-cover"
                  >
                    <source src={currentVideo.webm} type="video/webm" />
                    <source src={currentVideo.mp4} type="video/mp4" />
                  </motion.video>
                </AnimatePresence>

                {/* Minimal bottom-edge gradient ONLY for caption pill readability */}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/45 to-transparent pointer-events-none" />

                {/* Item Name Pill & Carousel Dots */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 px-4 py-2 rounded-full bg-[#2B1B12]/75 backdrop-blur-md border border-white/15 shadow-lg whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full bg-[#FFC629] animate-pulse" />
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#FBF3E7]">
                    {currentVideo.label}
                  </span>
                  <div className="flex items-center gap-1.5 pl-2 border-l border-white/20">
                    {HERO_VIDEOS.map((vid, idx) => (
                      <button
                        key={vid.id}
                        onClick={() => setCurrentIndex(idx)}
                        aria-label={`Play ${vid.label}`}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          idx === currentIndex
                            ? "w-4 bg-[#FFC629]"
                            : "w-1.5 bg-white/40 hover:bg-white/75"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Element 1: Rotating Circular Stamp Badge (Top-Right) */}
              <div className="hidden sm:flex absolute -top-4 -right-2 sm:right-2 w-24 h-24 items-center justify-center pointer-events-none z-30">
                <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow">
                  <defs>
                    <path
                      id="circleBadgePath"
                      d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                    />
                  </defs>
                  <text className="fill-[#2B1B12] text-[10.5px] font-mono uppercase tracking-[0.26em] font-semibold">
                    <textPath href="#circleBadgePath">
                      FRESH • CRAFTED • DAILY •
                    </textPath>
                  </text>
                </svg>
                <div className="absolute w-9 h-9 rounded-full bg-[#2B1B12] flex items-center justify-center shadow-md border border-[#FFC629]/50">
                  <Coffee className="w-4 h-4 text-[#FFC629]" />
                </div>
              </div>

              {/* Floating Element 2: Glass Card "5.0 ★ Google Verified" (Top-Left) */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-2.5 absolute top-8 -left-4 lg:-left-8 px-4 py-2.5 rounded-2xl bg-[#FFFDF9]/92 backdrop-blur-md border border-[#E9D8C0] shadow-[0_14px_30px_rgba(43,27,18,0.12)] z-30"
              >
                <div className="w-8 h-8 rounded-xl bg-[#FFC629]/20 flex items-center justify-center text-[#B8743A]">
                  <Star className="w-4 h-4 fill-[#FFC629] text-[#B8743A]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#2B1B12] leading-none">5.0 ★</p>
                  <p className="text-[10px] font-mono text-[#644C3D] mt-0.5">
                    {t("hero.google_verified", "Google Verified")}
                  </p>
                </div>
              </motion.div>

              {/* Floating Element 3: Subtle Steam/Leaf Accent (Bottom-Right) */}
              <motion.svg
                viewBox="0 0 60 60"
                fill="none"
                className="hidden md:block absolute -bottom-2 right-6 w-12 h-12 text-[#B8743A]/60 z-30 pointer-events-none"
                animate={{ y: [0, -6, 0], rotate: [-4, 4, -4] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
              >
                <path
                  d="M16 46 C18 28, 30 16, 46 12 C44 30, 34 42, 16 46 Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path d="M16 46 Q30 30 46 12" stroke="currentColor" strokeWidth="1.4" />
              </motion.svg>
            </motion.div>
          </div>
        </div>

        {/* BOTTOM OVERLAPPING DARK OLIVE STATS BAR */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 lg:mt-14 relative z-30 rounded-[28px] bg-[#3A3A1F] text-[#FBF3E7] px-6 py-6 sm:px-10 sm:py-7 shadow-[0_24px_50px_-12px_rgba(43,27,18,0.3)] border border-white/10"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            <div className="flex items-center gap-3.5 pt-2 lg:pt-0">
              <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-[#FFC629] shrink-0">
                <Star className="w-5 h-5 fill-[#FFC629]" />
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold leading-none">
                  <CountUpNumber end={5.0} decimals={1} />
                </p>
                <p className="text-xs text-[#E9D8C0]/80 mt-1">
                  {t("stats.google_rating", "Google Verified Rating")}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-2 lg:pt-0 lg:pl-8">
              <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-[#FFC629] shrink-0">
                <Coffee className="w-5 h-5" />
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold leading-none">
                  <CountUpNumber end={34} suffix="+" />
                </p>
                <p className="text-xs text-[#E9D8C0]/80 mt-1">
                  {t("stats.signature_drinks", "Signature Beverages")}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-4 lg:pt-0 lg:pl-8">
              <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-[#FFC629] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-serif text-xl sm:text-2xl font-semibold leading-none">
                  08:00–20:00
                </p>
                <p className="text-xs text-[#E9D8C0]/80 mt-1">
                  {t("stats.open_daily", "Open Daily • Pattaya")}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-4 lg:pt-0 lg:pl-8">
              <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-[#FFC629] shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold leading-none">
                  {t("stats.cozy", "Cozy")}
                </p>
                <p className="text-xs text-[#E9D8C0]/80 mt-1">
                  {t("stats.atmosphere", "Omakase & Night Salon")}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
