"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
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
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);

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
    const vid = videoRef.current;
    if (!vid) return;
    if (isInView) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isInView, currentIndex]);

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
      style={{
        background: "linear-gradient(135deg, #6B4226 0%, #4A2E1C 45%, #2B1B12 100%)",
      }}
      className="relative text-[#FFF4E3] pt-24 sm:pt-28 lg:pt-24 pb-12 sm:pb-16 overflow-x-hidden"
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
      {/* Soft warm glow behind the blob */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 65% at 75% 45%, rgba(201, 138, 75, 0.35) 0%, rgba(201, 138, 75, 0) 70%)",
        }}
        aria-hidden="true"
      />

      {/* Smoother, Natural Organic Morphing Blob ClipPath */}
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <defs>
          <clipPath id="hero-organic-blob" clipPathUnits="objectBoundingBox">
            <path d="M0.18,0.08 C0.36,-0.01 0.68,-0.01 0.88,0.08 C1.02,0.15 1.03,0.44 0.98,0.7 C0.93,0.92 0.72,1.02 0.44,0.98 C0.18,0.94 0.01,0.78 0.02,0.52 C0.03,0.3 0.05,0.15 0.18,0.08 Z">
              <animate
                attributeName="d"
                dur="11s"
                repeatCount="indefinite"
                values="
                  M0.18,0.08 C0.36,-0.01 0.68,-0.01 0.88,0.08 C1.02,0.15 1.03,0.44 0.98,0.7 C0.93,0.92 0.72,1.02 0.44,0.98 C0.18,0.94 0.01,0.78 0.02,0.52 C0.03,0.3 0.05,0.15 0.18,0.08 Z;
                  M0.22,0.05 C0.42,-0.01 0.72,0.02 0.9,0.12 C1.02,0.2 1.01,0.5 0.96,0.74 C0.9,0.94 0.68,1.01 0.4,0.96 C0.15,0.91 0.01,0.72 0.03,0.46 C0.05,0.24 0.08,0.1 0.22,0.05 Z;
                  M0.15,0.11 C0.33,0.01 0.64,-0.01 0.85,0.09 C1.01,0.17 1.02,0.46 0.96,0.71 C0.9,0.93 0.7,1.01 0.43,0.97 C0.17,0.93 0.0,0.76 0.02,0.5 C0.04,0.28 0.04,0.19 0.15,0.11 Z;
                  M0.18,0.08 C0.36,-0.01 0.68,-0.01 0.88,0.08 C1.02,0.15 1.03,0.44 0.98,0.7 C0.93,0.92 0.72,1.02 0.44,0.98 C0.18,0.94 0.01,0.78 0.02,0.52 C0.03,0.3 0.05,0.15 0.18,0.08 Z
                "
              />
            </path>
          </clipPath>
        </defs>
      </svg>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Split Hero: Left ~45%, Right Blob ~55% */}
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-6">
          {/* LEFT COLUMN (~45%) */}
          <div className="w-full lg:w-[45%] min-w-0 text-center lg:text-left flex flex-col items-center lg:items-start">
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

          {/* RIGHT COLUMN (~55%): Bigger, Bleed-Edge Morphing Blob Video */}
          <div
            className="w-full lg:w-[55%] min-w-0 relative flex items-center justify-center lg:-mt-8 lg:-mr-12 xl:-mr-20"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              style={{ rotateX, rotateY, transformPerspective: 1000 }}
              className="relative w-full h-[60vh] min-h-[360px] max-h-[520px] lg:h-[78vh] lg:min-h-[540px] lg:max-h-[740px]"
            >
              {/* Clipped Crystal-Clear Video Container (NO blur, NO overlay, NO zoom > 1.05) */}
              <div
                data-no-cursor="true"
                className="relative w-full h-full overflow-hidden bg-[#EBD3B2] shadow-[0_28px_70px_rgba(43,27,18,0.2)]"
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

                {/* Minimal bottom gradient ONLY behind the drink-name pill */}
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />

                {/* Clean Drink-Name Pill (28px from bottom, centered, dark glass) */}
                <button
                  onClick={() => setCurrentIndex((prev) => (prev + 1) % HERO_VIDEOS.length)}
                  className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#2B1B12]/65 backdrop-blur-md border border-white/15 shadow-lg whitespace-nowrap cursor-pointer hover:bg-[#2B1B12]/85 transition-colors"
                  aria-label="Next drink video"
                >
                  <span className="w-2 h-2 rounded-full bg-[#FFC629]" />
                  <span className="text-xs font-medium tracking-wide text-white">
                    {currentVideo.label}
                  </span>
                </button>
              </div>

              {/* Glass Card: "5.0 Google Verified" */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="hidden sm:flex items-center gap-3 absolute top-12 left-2 lg:-left-4 px-4 py-3 rounded-2xl bg-[#FFF4E3]/12 backdrop-blur-md border border-[#FFF4E3]/20 shadow-[0_14px_32px_rgba(0,0,0,0.3)] z-30"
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
          </div>
        </div>
      </div>
    </section>
  );
}
