"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Dumbbell, Heart, Smile } from "lucide-react";
import {
  PROTEIN_BENEFIT_CHIPS,
  PROTEIN_DRINKS,
  ProteinDrink,
} from "@/data/proteinDrinksData";
import {
  DrinkParticlesLayer,
  ProteinDrinkVisual,
} from "@/components/sections/ProteinDrinkVisuals";
import SectionWaveDivider from "@/components/common/SectionWaveDivider";
import { useLanguage } from "@/context/LanguageContext";

const AUTOPLAY_MS = 5000;

function splitTwoLines(title: string): [string, string] {
  const words = title.trim().split(/\s+/);
  if (words.length <= 1) return [title, ""];
  return [words[0], words.slice(1).join(" ")];
}

function getBenefitIcon(iconName: "dumbbell" | "heart" | "smile") {
  if (iconName === "dumbbell") return Dumbbell;
  if (iconName === "heart") return Heart;
  return Smile;
}

export default function ProteinDrinksShowcase() {
  const { t } = useLanguage();

  const [activeIndex, setActiveIndex] = useState(0);
  const [outgoingIndex, setOutgoingIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [isAnimating, setIsAnimating] = useState(false);

  const [bgBase, setBgBase] = useState(PROTEIN_DRINKS[0].bg);
  const [bgOverlay, setBgOverlay] = useState(PROTEIN_DRINKS[0].bg);
  const [bgOverlayOpacity, setBgOverlayOpacity] = useState(1);

  const [isInView, setIsInView] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusedInside, setIsFocusedInside] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isFinePointer, setIsFinePointer] = useState(false);

  // Update progress bar transform directly via DOM ref so zero React re-renders occur per frame
  const progressRef = useRef(0);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  // State machine refs so callbacks always see current state cleanly
  const isAnimatingRef = useRef(false);
  const activeIndexRef = useRef(0);
  const pendingClickRef = useRef<{ index: number; dir: 1 | -1 } | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // GSAP animated nodes
  const oldDrinkRef = useRef<HTMLDivElement>(null);
  const newDrinkRef = useRef<HTMLDivElement>(null);
  const floatDrinkRef = useRef<HTMLDivElement>(null);
  const shadowEllipseRef = useRef<HTMLDivElement>(null);
  const glowPulseRef = useRef<HTMLDivElement>(null);
  const oldWatermarkRef = useRef<HTMLDivElement>(null);
  const newWatermarkRef = useRef<HTMLDivElement>(null);
  const oldTextRef = useRef<HTMLDivElement>(null);
  const newLine1Ref = useRef<HTMLSpanElement>(null);
  const newLine2Ref = useRef<HTMLSpanElement>(null);
  const newSubRef = useRef<HTMLDivElement>(null);

  // Mobile GSAP animated nodes (separate container on <lg so refs never collide)
  const mobileOldDrinkRef = useRef<HTMLDivElement>(null);
  const mobileNewDrinkRef = useRef<HTMLDivElement>(null);

  // Mouse parallax motion values (desktop pointer:fine only)
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const parallaxDrinkX = useSpring(rawMouseX, { stiffness: 90, damping: 24 });
  const parallaxDrinkY = useSpring(rawMouseY, { stiffness: 90, damping: 24 });

  const isPaused = isHovered || isFocusedInside || !isInView || isTabHidden || reducedMotion;

  // Detect reduced motion & fine pointer + preload configured drink PNGs + ScrollTrigger refresh
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setIsFinePointer(window.matchMedia("(pointer: fine)").matches);

    // Preload PNGs when present in config
    PROTEIN_DRINKS.forEach((d) => {
      if (d.image) {
        const img = new window.Image();
        img.src = d.image;
      }
    });

    const handleVis = () => setIsTabHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", handleVis);

    document.fonts?.ready.then(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      document.removeEventListener("visibilitychange", handleVis);
      timelineRef.current?.kill();
    };
  }, []);

  // Viewport observer + scroll fallback: pauses autoplay & float offscreen, triggers entrance cleanly
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const checkVisible = () => {
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.95 && rect.bottom > 0;
      setIsInView(inView);
      if (inView) {
        setHasEntered(true);
      }
    };

    checkVisible();

    const obs = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          setHasEntered(true);
        }
      },
      { threshold: 0 }
    );
    obs.observe(el);
    window.addEventListener("scroll", checkVisible, { passive: true });
    window.addEventListener("resize", checkVisible, { passive: true });

    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", checkVisible);
      window.removeEventListener("resize", checkVisible);
    };
  }, []);

  // Gentle 4s continuous float on active drink + breathing shadow ellipse
  useEffect(() => {
    const cup = floatDrinkRef.current;
    const shadow = shadowEllipseRef.current;
    if (!cup || reducedMotion || !isInView) return;

    const floatTween = gsap.to(cup, {
      y: -8,
      duration: 2.0,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    const shadowTween = shadow
      ? gsap.to(shadow, {
          scaleX: 0.9,
          scaleY: 0.85,
          opacity: 0.34,
          duration: 2.0,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        })
      : null;

    return () => {
      floatTween.kill();
      shadowTween?.kill();
      gsap.set(cup, { y: 0 });
    };
  }, [activeIndex, reducedMotion, isInView]);

  const getLocalizedDrink = useCallback(
    (drink: ProteinDrink) => ({
      ...drink,
      localizedName: t(`protein.${drink.id}_name`, drink.name),
      localizedWatermark: t(`protein.${drink.id}_name`, drink.watermark),
      localizedTagline: t(`protein.${drink.id}_tagline`, drink.tagline),
      localizedDesc: t(`protein.${drink.id}_desc`, drink.desc),
    }),
    [t]
  );

  const transitionTo = useCallback(
    (targetIndex: number, explicitDir?: 1 | -1) => {
      const normalized =
        ((targetIndex % PROTEIN_DRINKS.length) + PROTEIN_DRINKS.length) % PROTEIN_DRINKS.length;
      const current = activeIndexRef.current;
      if (normalized === current && !isAnimatingRef.current) return;

      const computedDir: 1 | -1 =
        explicitDir ?? (normalized > current ? 1 : -1);

      // Ignore interrupting running animation — queue only the latest click
      if (isAnimatingRef.current) {
        pendingClickRef.current = { index: normalized, dir: computedDir };
        return;
      }

      isAnimatingRef.current = true;
      setIsAnimating(true);
      setOutgoingIndex(current);
      setDirection(computedDir);
      progressRef.current = 0;
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = "scaleX(0)";
      }

      // Cross-fade background layers (prev stays underneath, new fades in over 0.8s)
      setBgBase(PROTEIN_DRINKS[current].bg);
      setBgOverlayOpacity(0);
      setBgOverlay(PROTEIN_DRINKS[normalized].bg);

      activeIndexRef.current = normalized;
      setActiveIndex(normalized);
    },
    []
  );

  // Trigger background overlay opacity fade on drink change
  useEffect(() => {
    const raf = requestAnimationFrame(() => setBgOverlayOpacity(1));
    return () => cancelAnimationFrame(raf);
  }, [activeIndex]);

  // Run the 1.0s GSAP choreography whenever outgoingIndex !== null
  useLayoutEffect(() => {
    if (outgoingIndex === null) return;

    timelineRef.current?.kill();

    if (reducedMotion) {
      // Reduced motion: crisp immediate fade settle
      const finish = window.setTimeout(() => {
        isAnimatingRef.current = false;
        setIsAnimating(false);
        setOutgoingIndex(null);
      }, 220);
      return () => window.clearTimeout(finish);
    }

    const dir = direction;
    const isDesktop = typeof window !== "undefined" && window.innerWidth >= 1024;
    const activeDrinkNode = isDesktop ? newDrinkRef.current : mobileNewDrinkRef.current;
    const outDrinkNode = isDesktop ? oldDrinkRef.current : mobileOldDrinkRef.current;

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimatingRef.current = false;
        setIsAnimating(false);
        setOutgoingIndex(null);

        if (
          pendingClickRef.current &&
          pendingClickRef.current.index !== activeIndexRef.current
        ) {
          const queued = pendingClickRef.current;
          pendingClickRef.current = null;
          transitionTo(queued.index, queued.dir);
        } else {
          pendingClickRef.current = null;
        }
      },
    });

    // 1. Old text fades up cleanly (0.35s)
    if (oldTextRef.current) {
      tl.fromTo(
        oldTextRef.current,
        { opacity: 1, y: 0 },
        { opacity: 0, y: -20, duration: 0.35, ease: "power2.in" },
        0
      );
    }

    // 2. Old drink drops gently & shrinks slightly (0.36s, power2.in)
    if (outDrinkNode) {
      tl.fromTo(
        outDrinkNode,
        { y: 0, scale: 1, opacity: 1 },
        { y: 60, scale: 0.94, opacity: 0, duration: 0.36, ease: "power2.in" },
        0
      );
    }

    // 3. Watermark slides horizontally out + new slides in from opposite side (0.8s, power3.inOut)
    if (oldWatermarkRef.current) {
      tl.fromTo(
        oldWatermarkRef.current,
        { x: 0, opacity: 1 },
        { x: -dir * 160, opacity: 0, duration: 0.8, ease: "power3.inOut" },
        0
      );
    }
    if (newWatermarkRef.current) {
      tl.fromTo(
        newWatermarkRef.current,
        { x: dir * 160, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: "power3.inOut" },
        0.05
      );
    }

    // 4. Glow halo behind active glass pulses softly during transition
    if (glowPulseRef.current) {
      tl.fromTo(
        glowPulseRef.current,
        { scale: 0.82, opacity: 0.35 },
        { scale: 1.08, opacity: 0.78, duration: 0.55, ease: "power2.out" },
        0.2
      ).to(
        glowPulseRef.current,
        { scale: 1, opacity: 0.55, duration: 0.45, ease: "power2.inOut" },
        0.65
      );
    }

    // 5. New drink rises cleanly with slight organic overshoot (0.68s, back.out subtle)
    if (activeDrinkNode) {
      tl.fromTo(
        activeDrinkNode,
        { y: 80, scale: 0.92, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.68, ease: "back.out(1.2)" },
        0.32
      );
    }

    // 6. New title lines mask-reveal staggered 0.08s + description/CTA fade up
    if (newLine1Ref.current) {
      tl.fromTo(
        newLine1Ref.current,
        { yPercent: 108, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.52, ease: "power3.out" },
        0.28
      );
    }
    if (newLine2Ref.current) {
      tl.fromTo(
        newLine2Ref.current,
        { yPercent: 108, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 0.54, ease: "power3.out" },
        0.36
      );
    }
    if (newSubRef.current) {
      tl.fromTo(
        newSubRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.48, ease: "power2.out" },
        0.42
      );
    }

    timelineRef.current = tl;

    return () => {
      tl.kill();
    };
  }, [outgoingIndex, direction, reducedMotion, transitionTo]);

  // Auto-play 5s progress ticker with instant pause/resume (zero React state churn)
  useEffect(() => {
    if (isPaused || isAnimating) return;

    let rafId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = now - lastTime;
      lastTime = now;
      progressRef.current += dt / AUTOPLAY_MS;

      if (progressRef.current >= 1) {
        progressRef.current = 0;
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = "scaleX(0)";
        }
        transitionTo((activeIndexRef.current + 1) % PROTEIN_DRINKS.length, 1);
        return;
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, progressRef.current))})`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, isAnimating, activeIndex, transitionTo]);

  const handleStageMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!isFinePointer || reducedMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawMouseX.set(nx * 14);
    rawMouseY.set(ny * 10);
  };

  const handleStageMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
    setIsHovered(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      transitionTo((activeIndex + 1) % PROTEIN_DRINKS.length, 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      transitionTo((activeIndex - 1 + PROTEIN_DRINKS.length) % PROTEIN_DRINKS.length, -1);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 42) {
      if (deltaX < 0) {
        transitionTo((activeIndex + 1) % PROTEIN_DRINKS.length, 1);
      } else {
        transitionTo((activeIndex - 1 + PROTEIN_DRINKS.length) % PROTEIN_DRINKS.length, -1);
      }
    }
  };

  const currentDrink = getLocalizedDrink(PROTEIN_DRINKS[activeIndex]);
  const outgoingDrink =
    outgoingIndex !== null ? getLocalizedDrink(PROTEIN_DRINKS[outgoingIndex]) : null;

  const [currLine1, currLine2] = splitTwoLines(currentDrink.localizedName);
  const [prevLine1, prevLine2] = outgoingDrink
    ? splitTwoLines(outgoingDrink.localizedName)
    : ["", ""];
  const [headingWord1, headingWord2] = splitTwoLines(t("protein.heading", "Protein Drinks"));

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      tabIndex={0}
      aria-label="Protein Drinks New Launch Showcase"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleStageMouseMove}
      onMouseLeave={handleStageMouseLeave}
      onFocus={() => setIsFocusedInside(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) {
          setIsFocusedInside(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      style={{ "--drink-accent": currentDrink.accent } as React.CSSProperties}
      className="relative w-full min-h-screen bg-[#160E09] text-[#FFF4E3] overflow-hidden focus:outline-none select-none flex flex-col justify-between"
    >
      {/* Cross-fading radial background layers */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: bgBase }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-[800ms] ease-in-out"
        style={{ background: bgOverlay, opacity: bgOverlayOpacity }}
        aria-hidden="true"
      />

      {/* Top curvy wave transition from Espresso Marquee (#1E120B) into dynamic drink gradient */}
      <div
        className="relative w-full overflow-hidden leading-none pointer-events-none select-none -mt-px z-[7]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block w-full h-9 sm:h-12 lg:h-14"
        >
          <path
            d="M0,0 L1440,0 L1440,36 C1260,8 1040,-4 780,32 C520,68 240,64 0,20 Z"
            fill="#1E120B"
          />
        </svg>
      </div>

      {/* Subtle ambient radial glow behind center drink (zero GPU blur shader) */}
      <div
        ref={glowPulseRef}
        className="absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] rounded-full opacity-45 pointer-events-none z-[2] transition-opacity duration-700"
        style={{
          background: `radial-gradient(circle, ${currentDrink.accent}55 0%, ${currentDrink.accent}18 42%, transparent 72%)`,
        }}
        aria-hidden="true"
      />

      {/* Flavor-matched atmospheric floating particles (safe-zone masked near top heading) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentDrink.id}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55 }}
          style={{
            x: isFinePointer && !reducedMotion ? parallaxDrinkX : 0,
            y: isFinePointer && !reducedMotion ? parallaxDrinkY : 0,
            maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.16) 22%, rgba(0,0,0,1) 38%)",
            WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.06) 0%, rgba(0,0,0,0.16) 22%, rgba(0,0,0,1) 38%)",
          }}
          className="absolute inset-0 pointer-events-none z-[4]"
        >
          <DrinkParticlesLayer
            kind={currentDrink.particles}
            accent={currentDrink.accent}
            reducedMotion={reducedMotion}
            isPaused={!isInView}
          />
        </motion.div>
      </AnimatePresence>

      {/* GIANT SLIDING WATERMARK TEXT BEHIND DRINK */}
      <div
        className="absolute inset-x-0 top-[37%] sm:top-[38%] lg:top-[40%] flex justify-center items-center pointer-events-none overflow-hidden z-[6]"
        aria-hidden="true"
      >
        {outgoingDrink && (
          <div
            ref={oldWatermarkRef}
            className="absolute font-serif font-medium tracking-tight whitespace-nowrap text-[14vw] sm:text-[11.5vw] xl:text-[10.8vw] leading-none text-[#FFF4E3]/[0.085]"
          >
            {outgoingDrink.localizedWatermark}
          </div>
        )}
        <div
          ref={newWatermarkRef}
          className="font-serif font-medium tracking-tight whitespace-nowrap text-[14vw] sm:text-[11.5vw] xl:text-[10.8vw] leading-none text-[#FFF4E3]/[0.085]"
        >
          {currentDrink.localizedWatermark}
        </div>
      </div>

      {/* SECTION HEADER + MAIN CONTENT WRAPPER */}
      <div
        ref={stageRef}
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-[clamp(16px,2.3vw,28px)] pb-4 flex-1 flex flex-col justify-between"
      >
        {/* TOP HEADER BLOCK (Anchor target sits right above heading) */}
        <div className="relative z-20 text-center max-w-5xl mx-auto mb-[28px]">
          <span id="new-launch" data-nav-id="#new-launch" className="anchor-target" aria-hidden="true" />

          <h2
            style={{ fontFamily: "var(--font-serif), 'Fraunces', Georgia, serif" }}
            className="font-serif text-[clamp(56px,8.5vw,132px)] font-semibold leading-[0.95] tracking-[-0.02em] text-center inline-block relative"
          >
            <span className="inline-flex flex-wrap sm:flex-nowrap items-baseline justify-center gap-x-[0.22em]">
              {/* Word 1: Cream #FFF4E3 */}
              <span className="inline-block overflow-hidden py-1 -my-1">
                <motion.span
                  initial={reducedMotion ? { opacity: 0 } : { y: "100%", opacity: 0 }}
                  animate={
                    hasEntered || reducedMotion
                      ? { y: 0, opacity: 1 }
                      : reducedMotion
                      ? { opacity: 0 }
                      : { y: "100%", opacity: 0 }
                  }
                  transition={
                    reducedMotion
                      ? { duration: 0.3 }
                      : { duration: 0.9, delay: 0, ease: [0.16, 1, 0.3, 1] }
                  }
                  className="inline-block text-[#FFF4E3] [text-shadow:0_6px_26px_rgba(201,138,75,0.25)]"
                >
                  {headingWord1}
                </motion.span>
              </span>

              {/* Word 2: Italic caramel gradient shimmer */}
              {headingWord2 && (
                <span className="inline-block overflow-hidden py-1 -my-1 pr-2 sm:pr-3">
                  <motion.span
                    initial={reducedMotion ? { opacity: 0 } : { y: "100%", opacity: 0 }}
                    animate={
                      hasEntered || reducedMotion
                        ? { y: 0, opacity: 1 }
                        : reducedMotion
                        ? { opacity: 0 }
                        : { y: "100%", opacity: 0 }
                    }
                    transition={
                      reducedMotion
                        ? { duration: 0.3 }
                        : { duration: 0.9, delay: 0.12, ease: [0.16, 1, 0.3, 1] }
                    }
                    className={`inline-block italic font-semibold protein-drinks-shimmer drop-shadow-[0_6px_22px_rgba(201,138,75,0.25)] ${
                      !isInView || reducedMotion ? "anim-paused" : ""
                    }`}
                  >
                    {headingWord2}
                  </motion.span>
                </span>
              )}
            </span>

            {/* Desktop NEW sticker at top-right of "Drinks" (never overlapping letters) */}
            <motion.div
              initial={
                reducedMotion
                  ? { opacity: 0, rotate: -12 }
                  : { scale: 0, rotate: -40, opacity: 0 }
              }
              animate={
                hasEntered || reducedMotion
                  ? { scale: 1, rotate: -12, opacity: 1 }
                  : reducedMotion
                  ? { opacity: 0, rotate: -12 }
                  : { scale: 0, rotate: -40, opacity: 0 }
              }
              transition={
                reducedMotion
                  ? { duration: 0.3 }
                  : { duration: 0.55, delay: 0.36, ease: [0.34, 1.56, 0.64, 1] }
              }
              className="hidden sm:flex absolute -top-3 -right-14 lg:-top-2 lg:-right-16 w-16 h-16 pointer-events-none select-none z-20"
              aria-hidden="true"
            >
              <motion.div
                animate={
                  reducedMotion || !isInView
                    ? { rotate: 0 }
                    : { rotate: [-4, 4, -4] }
                }
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  background:
                    "linear-gradient(135deg, #F0C48A 0%, #C98A4B 52%, #8A5330 100%)",
                }}
                className="w-full h-full rounded-full flex items-center justify-center border border-[#FFF4E3]/30 shadow-[0_10px_26px_rgba(0,0,0,0.45),0_0_20px_rgba(201,138,75,0.28)]"
              >
                <span className="font-sans font-bold text-[12px] tracking-[0.08em] text-[#FFF4E3] uppercase">
                  NEW
                </span>
              </motion.div>
            </motion.div>

            {/* Mobile (390px) NEW sticker positioned neatly above-right of heading */}
            <motion.div
              initial={
                reducedMotion
                  ? { opacity: 0, rotate: -12 }
                  : { scale: 0, rotate: -40, opacity: 0 }
              }
              animate={
                hasEntered || reducedMotion
                  ? { scale: 1, rotate: -12, opacity: 1 }
                  : reducedMotion
                  ? { opacity: 0, rotate: -12 }
                  : { scale: 0, rotate: -40, opacity: 0 }
              }
              transition={
                reducedMotion
                  ? { duration: 0.3 }
                  : { duration: 0.55, delay: 0.36, ease: [0.34, 1.56, 0.64, 1] }
              }
              className="sm:hidden flex absolute -top-7 right-1 w-12 h-12 pointer-events-none select-none z-20"
              aria-hidden="true"
            >
              <motion.div
                animate={
                  reducedMotion || !isInView ? { rotate: 0 } : { rotate: [-4, 4, -4] }
                }
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  background:
                    "linear-gradient(135deg, #F0C48A 0%, #C98A4B 52%, #8A5330 100%)",
                }}
                className="w-full h-full rounded-full flex items-center justify-center border border-[#FFF4E3]/30 shadow-[0_8px_20px_rgba(0,0,0,0.45),0_0_16px_rgba(201,138,75,0.28)]"
              >
                <span className="font-sans font-bold text-[10px] tracking-[0.08em] text-[#FFF4E3] uppercase">
                  NEW
                </span>
              </motion.div>
            </motion.div>
          </h2>

          <motion.p
            initial={reducedMotion ? { opacity: 0 } : { y: 16, opacity: 0 }}
            animate={
              hasEntered || reducedMotion
                ? { y: 0, opacity: 1 }
                : reducedMotion
                ? { opacity: 0 }
                : { y: 16, opacity: 0 }
            }
            transition={
              reducedMotion
                ? { duration: 0.3 }
                : { duration: 0.6, delay: 0.52, ease: [0.16, 1, 0.3, 1] }
            }
            style={{ fontFamily: "var(--font-sans), 'DM Sans', system-ui, sans-serif" }}
            className="mt-[20px] max-w-[520px] mx-auto font-sans not-italic text-[18px] sm:text-[21px] tracking-[0.04em] text-[#FFF4E3]/78 leading-relaxed"
          >
            {t("protein.subtitle", "Healthy Sips... Great Taste!")}
          </motion.p>
        </div>

        {/* STAGE LAYOUT: Mobile (< lg) vs Desktop (lg+) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center flex-1">
          {/* MOBILE TOP CENTERPIECE DRINK (< lg) */}
          <div className="lg:hidden relative flex flex-col items-center justify-center my-2 min-h-[300px] sm:min-h-[340px]">
            <div className="relative w-56 h-[290px] sm:w-64 sm:h-[340px] flex items-end justify-center">
              {outgoingDrink && (
                <div ref={mobileOldDrinkRef} className="absolute inset-0 flex items-end justify-center">
                  <ProteinDrinkVisual
                    drink={outgoingDrink}
                    alt={outgoingDrink.localizedName}
                    size="stage"
                    className="w-full h-full"
                  />
                </div>
              )}
              <div ref={mobileNewDrinkRef} className="w-full h-full flex items-end justify-center">
                <ProteinDrinkVisual
                  drink={currentDrink}
                  alt={currentDrink.localizedName}
                  size="stage"
                  className="w-full h-full drop-shadow-[0_24px_45px_rgba(0,0,0,0.65)]"
                />
              </div>
            </div>
            {/* Soft breathing base shadow */}
            <div
              className="w-44 h-5 rounded-full bg-black/60 blur-md -mt-2"
              aria-hidden="true"
            />
          </div>

          {/* LEFT COLUMN: Drink Title, 2-Line Description, Outlined CTA & 3 Benefit Chips */}
          <div className="lg:col-span-4 lg:order-1 order-2 text-center lg:text-left flex flex-col items-center lg:items-start relative min-h-[240px] lg:min-h-[290px] justify-center">
            <div aria-live="polite" className="sr-only">
              {currentDrink.localizedName}
            </div>

            {/* Outgoing text clone during transition */}
            {outgoingDrink && (
              <div
                ref={oldTextRef}
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center lg:items-start"
              >
                <h3 className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.04] tracking-tight text-[#FFF4E3]">
                  <span className="block">{prevLine1}</span>
                  {prevLine2 && (
                    <span className="block italic font-normal" style={{ color: outgoingDrink.accent }}>
                      {prevLine2}
                    </span>
                  )}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#FFF4E3]/80 max-w-xs line-clamp-2">
                  {outgoingDrink.localizedDesc}
                </p>
              </div>
            )}

            {/* Incoming / Active Drink Title & Info */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={hasEntered || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="w-full flex flex-col items-center lg:items-start"
            >
              <h3 className="font-serif text-4xl sm:text-5xl xl:text-[3.4rem] font-semibold leading-[1.04] tracking-tight text-[#FFF4E3]">
                <span className="block overflow-hidden pb-1">
                  <span ref={newLine1Ref} className="block">
                    {currLine1}
                  </span>
                </span>
                {currLine2 && (
                  <span className="block overflow-hidden pb-1">
                    <span
                      ref={newLine2Ref}
                      className="block italic font-normal transition-colors duration-500"
                      style={{ color: currentDrink.accent }}
                    >
                      {currLine2}
                    </span>
                  </span>
                )}
              </h3>

              <div ref={newSubRef} className="w-full flex flex-col items-center lg:items-start">
                <p className="mt-3 text-sm sm:text-base text-[#FFF4E3]/82 leading-relaxed max-w-sm line-clamp-2">
                  {currentDrink.localizedDesc}
                </p>

                {/* Outlined Button styled cleanly with drink accent */}
                <div className="mt-6">
                  <a
                    href="#locations"
                    style={{ borderColor: "var(--drink-accent)" }}
                    className="inline-flex items-center justify-center px-7 py-3 rounded-full border text-xs sm:text-sm font-semibold tracking-wide text-[#FFF4E3] hover:bg-white/10 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC629] focus-visible:ring-offset-2 focus-visible:ring-offset-[#160E09]"
                  >
                    {t("protein.cta", "Grab Yours Today")}
                  </a>
                </div>

                {/* 3 Shared Benefit Chips */}
                <div className="mt-6 flex flex-wrap justify-center lg:justify-start gap-2">
                  {PROTEIN_BENEFIT_CHIPS.map((chip) => {
                    const Icon = getBenefitIcon(chip.icon);
                    return (
                      <div
                        key={chip.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.06] border border-white/12 text-xs text-[#FFF4E3]/88"
                      >
                        <Icon
                          className="w-3.5 h-3.5 shrink-0 transition-colors duration-500"
                          style={{ color: currentDrink.accent }}
                        />
                        <span>{t(chip.labelKey, chip.fallback)}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>

          {/* CENTER COLUMN: GIANT HERO DRINK ON DESKTOP (lg+, slightly cropped cleanly at section bottom) */}
          <div className="hidden lg:flex lg:col-span-4 lg:order-2 flex-col items-center justify-end self-end relative -mb-14 xl:-mb-16 pointer-events-none">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 50, scale: 0.94 }}
              animate={
                hasEntered || reducedMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 50, scale: 0.94 }
              }
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              style={{
                x: isFinePointer && !reducedMotion ? parallaxDrinkX : 0,
                y: isFinePointer && !reducedMotion ? parallaxDrinkY : 0,
              }}
              className="relative w-full max-w-[400px] xl:max-w-[450px] h-[68vh] max-h-[710px] flex items-end justify-center"
            >
              {/* Outgoing glass dropping/fading down */}
              {outgoingDrink && (
                <div
                  ref={oldDrinkRef}
                  className="absolute inset-0 flex items-end justify-center"
                >
                  <ProteinDrinkVisual
                    drink={outgoingDrink}
                    alt={outgoingDrink.localizedName}
                    size="stage"
                    className="w-full h-full drop-shadow-[0_28px_60px_rgba(0,0,0,0.7)]"
                  />
                </div>
              )}

              {/* Active glass rising + floating softly */}
              <div ref={newDrinkRef} className="w-full h-full flex items-end justify-center">
                <div ref={floatDrinkRef} className="w-full h-full flex items-end justify-center">
                  <ProteinDrinkVisual
                    drink={currentDrink}
                    alt={currentDrink.localizedName}
                    size="stage"
                    className="w-full h-full drop-shadow-[0_28px_65px_rgba(0,0,0,0.72)]"
                  />
                </div>
              </div>
            </motion.div>

            {/* Breathing soft ellipse shadow under drink */}
            <div
              ref={shadowEllipseRef}
              className="w-60 h-7 rounded-full bg-black/65 blur-lg -mt-4 opacity-50"
              aria-hidden="true"
            />
          </div>

          {/* RIGHT COLUMN: Italic Tagline + Rounded Thumbnails + Progress Bar + Controls */}
          <div className="lg:col-span-4 lg:order-3 order-3 flex flex-col items-center lg:items-end justify-center space-y-5 pb-14 lg:pb-0">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentDrink.id}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="font-serif italic text-xl sm:text-2xl text-[#FFF4E3]/92 text-center lg:text-right"
              >
                {currentDrink.localizedTagline}
              </motion.p>
            </AnimatePresence>

            {/* Thumbnails Row (staggers in cleanly on first view) */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={hasEntered || reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 sm:gap-3.5"
              role="tablist"
              aria-label="Choose protein drink"
            >
              {PROTEIN_DRINKS.map((drink, idx) => {
                const isActive = idx === activeIndex;
                const dLoc = getLocalizedDrink(drink);
                return (
                  <button
                    key={drink.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={dLoc.localizedName}
                    onClick={() => transitionTo(idx)}
                    className={`relative w-20 h-26 sm:w-22 sm:h-28 rounded-2xl bg-[#1E120B]/70 backdrop-blur-md p-2 flex items-center justify-center transition-transform duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC629] ${
                      isActive ? "-translate-y-1.5 bg-white/[0.09]" : "hover:-translate-y-0.5 opacity-78 hover:opacity-100"
                    }`}
                  >
                    {/* Subtle base border */}
                    <span
                      className="absolute inset-0 rounded-2xl border border-white/15 pointer-events-none"
                      aria-hidden="true"
                    />
                    {/* Gliding golden/accent outline ring */}
                    {isActive && (
                      <motion.span
                        layoutId="proteinActiveThumbRing"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        style={{
                          borderColor: currentDrink.accent,
                          boxShadow: `0 0 18px ${currentDrink.accent}40`,
                        }}
                        className="absolute inset-0 rounded-2xl border-2 pointer-events-none"
                        aria-hidden="true"
                      />
                    )}
                    <ProteinDrinkVisual
                      drink={drink}
                      alt={dLoc.localizedName}
                      size="thumb"
                      className="w-full h-full"
                    />
                  </button>
                );
              })}
            </motion.div>

            {/* Thin Progress Bar + Arrow Controls */}
            <div className="w-full max-w-[268px] sm:max-w-[292px] flex flex-col gap-3">
              {/* Auto-advance progress track */}
              <div
                className="w-full h-[3px] rounded-full bg-white/15 overflow-hidden"
                aria-hidden="true"
              >
                <div
                  ref={progressBarRef}
                  className="w-full h-full rounded-full origin-left transition-colors duration-500"
                  style={{
                    transform: "scaleX(0)",
                    backgroundColor: currentDrink.accent,
                  }}
                />
              </div>

              <div className="flex items-center justify-between">
                {/* Mobile-friendly progress indicator dots */}
                <div className="flex items-center gap-1.5">
                  {PROTEIN_DRINKS.map((drink, idx) => (
                    <button
                      key={drink.id}
                      type="button"
                      aria-label={`Slide ${idx + 1}: ${drink.name}`}
                      onClick={() => transitionTo(idx)}
                      className="p-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC629] rounded-full"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all duration-300 ${
                          idx === activeIndex ? "w-5" : "w-1.5 bg-white/30"
                        }`}
                        style={
                          idx === activeIndex
                            ? { backgroundColor: currentDrink.accent }
                            : undefined
                        }
                      />
                    </button>
                  ))}
                </div>

                {/* Prev / Next arrow controls */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      transitionTo((activeIndex - 1 + PROTEIN_DRINKS.length) % PROTEIN_DRINKS.length, -1)
                    }
                    aria-label="Previous drink"
                    className="w-9 h-9 rounded-full border border-white/20 bg-white/[0.06] hover:bg-white/[0.14] flex items-center justify-center text-[#FFF4E3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC629]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      transitionTo((activeIndex + 1) % PROTEIN_DRINKS.length, 1)
                    }
                    aria-label="Next drink"
                    className="w-9 h-9 rounded-full border border-white/20 bg-white/[0.06] hover:bg-white/[0.14] flex items-center justify-center text-[#FFF4E3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC629]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Seamless Wave Divider transitioning into Light Cream BrandStory section */}
      <div className="relative z-20 w-full mt-auto">
        <SectionWaveDivider fillColor="#FBF3E7" />
      </div>
    </section>
  );
}
