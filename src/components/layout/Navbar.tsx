"use client";

import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Check } from "lucide-react";
import BrandLogo from "@/components/common/BrandLogo";
import LanguageSwitcher from "@/components/common/LanguageSwitcher";
import CafeDoodlesBg from "@/components/common/CafeDoodlesBg";
import { useLanguage } from "@/context/LanguageContext";

interface NavbarProps {
  onOpenReservation?: () => void;
}

export default function Navbar({ }: NavbarProps) {
  const { t, language, setLanguage, languages } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [isMounted, setIsMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const mobileScrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setIsMounted(true);
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      if (window.scrollY < 160) {
        setActiveSection("");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const anchors = Array.from(
      document.querySelectorAll<HTMLElement>(".anchor-target[data-nav-id]")
    );
    const sectionToNavId = new Map<Element, string>();

    for (const anchor of anchors) {
      const section = anchor.closest("section");
      const navId = anchor.dataset.navId;
      if (section && navId) {
        sectionToNavId.set(section, navId);
      }
    }

    if (sectionToNavId.size === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const matchedNavId = sectionToNavId.get(entry.target);
            if (matchedNavId) {
              setActiveSection(matchedNavId);
            }
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );

    sectionToNavId.forEach((_, section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (mobileScrollTimerRef.current !== null) {
        window.clearTimeout(mobileScrollTimerRef.current);
      }
    };
  }, []);

  // Lock page & Lenis scroll while mobile overlay is open + close on Escape
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      window.dispatchEvent(new CustomEvent("coffeeholic:scrolllock", { detail: { locked: true } }));

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setMobileMenuOpen(false);
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "";
        document.documentElement.style.overflow = "";
        window.dispatchEvent(new CustomEvent("coffeeholic:scrolllock", { detail: { locked: false } }));
      };
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      window.dispatchEvent(new CustomEvent("coffeeholic:scrolllock", { detail: { locked: false } }));
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleMobileNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (mobileScrollTimerRef.current !== null) {
      window.clearTimeout(mobileScrollTimerRef.current);
    }
    setMobileMenuOpen(false);
    // Close animation completes (~250ms) and scroll lock lifts before smooth anchor scroll
    mobileScrollTimerRef.current = window.setTimeout(() => {
      window.history.replaceState(null, "", href);
      window.dispatchEvent(new CustomEvent("coffeeholic:scrollto", { detail: { href } }));
      mobileScrollTimerRef.current = null;
    }, 300);
  };

  const navLinks = [
    { name: t("nav.philosophy", "Philosophy"), href: "#about" },
    { name: t("nav.collection", "Collection"), href: "#collection" },
    { name: t("nav.experience", "Experience"), href: "#experience" },
    { name: t("nav.motion", "Motion"), href: "#motion" },
    { name: t("nav.gallery", "Gallery"), href: "#gallery" },
    { name: t("nav.ateliers", "Cafe & Bar"), href: "#locations" },
  ];

  // Rendered via React Portal directly in document.body so parent navbar backdrop-filter never clips position: fixed
  const mobileOverlay = (
    <AnimatePresence>
      {mobileMenuOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: { duration: reducedMotion ? 0.15 : 0.35, ease: [0.22, 1, 0.36, 1] },
          }}
          exit={
            reducedMotion
              ? { opacity: 0, transition: { duration: 0.12 } }
              : { opacity: 0, y: -16, transition: { duration: 0.25, ease: [0.4, 0, 1, 1] } }
          }
          style={{
            background: "linear-gradient(160deg, #2B1B12 0%, #4A2E1C 55%, #1E120B 100%)",
            WebkitOverflowScrolling: "touch",
            paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))",
          }}
          className="lg:hidden fixed inset-0 h-[100dvh] w-full z-[100] overflow-y-auto flex flex-col justify-between"
        >
          {/* Faint doodle layer at 6% effective opacity */}
          <div className="fixed inset-0 opacity-50 pointer-events-none" aria-hidden="true">
            <CafeDoodlesBg variant="story" tone="dark" reducedMotion={reducedMotion} />
          </div>

          {/* Overlay Top Bar matching navbar height/padding so header never jumps */}
          <div className="relative z-10 shrink-0 w-full max-w-7xl mx-auto px-4 sm:px-6 py-3.5 sm:py-5 flex items-center justify-between gap-2">
            <div onClick={() => setMobileMenuOpen(false)}>
              <BrandLogo href="/" size="md" variant="cutout" theme="dark" />
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-[#FFF4E3] hover:text-[#E3A86B] transition-colors rounded-full bg-[#FFF4E3]/10 border border-[#FFF4E3]/20 active:scale-95 cursor-pointer [-webkit-tap-highlight-color:transparent]"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Vertical Links */}
          <nav
            aria-label="Mobile navigation"
            className="relative z-10 flex-1 shrink-0 w-full max-w-xl mx-auto px-5 sm:px-8 py-2 flex flex-col justify-center"
          >
            <div className="flex flex-col divide-y divide-[#FFF4E3]/[0.12]">
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.href;
                const numLabel = String(idx + 1).padStart(2, "0");
                return (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    data-mobile-nav="true"
                    aria-current={isActive ? "location" : undefined}
                    initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: reducedMotion
                        ? { duration: 0.1 }
                        : { duration: 0.35, delay: 0.08 + idx * 0.06, ease: [0.22, 1, 0.36, 1] },
                    }}
                    exit={
                      reducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 12, transition: { duration: 0.18 } }
                    }
                    onClick={(e) => handleMobileNavClick(e, link.href)}
                    style={{
                      fontFamily: "var(--font-serif), 'Fraunces', Georgia, serif",
                      WebkitTapHighlightColor: "transparent",
                    }}
                    className={`group min-h-[50px] py-2 sm:py-2.5 flex items-center gap-3.5 font-serif text-[clamp(20px,5.4vw,26px)] leading-[1.25] transition-colors cursor-pointer select-none focus-visible:outline-none focus-visible:text-[#E3A86B] active:text-[#E3A86B] ${
                      isActive ? "text-[#E3A86B]" : "text-[#FFF4E3] hover:text-[#E3A86B]"
                    }`}
                  >
                    <span className="font-mono text-[11px] sm:text-xs tracking-[0.16em] text-[#E3A86B] font-semibold w-6 shrink-0">
                      {numLabel}
                    </span>
                    <span className="flex-1 truncate">{link.name}</span>
                    {isActive && (
                      <span
                        className="w-2 h-2 rounded-full bg-[#E3A86B] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </motion.a>
                );
              })}
            </div>
          </nav>

          {/* Bottom Language Selector + Open Daily Hours */}
          <div className="relative z-10 shrink-0 w-full max-w-xl mx-auto px-5 sm:px-8 pt-4 border-t border-[#FFF4E3]/[0.12] space-y-3">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {languages.map((l) => {
                const isSelected = language === l.code;
                return (
                  <button
                    key={l.code}
                    type="button"
                    onClick={() => setLanguage(l.code)}
                    style={{ WebkitTapHighlightColor: "transparent" }}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-mono transition-colors cursor-pointer ${
                      isSelected
                        ? "bg-[#C98A4B] text-[#1E120B] font-semibold"
                        : "bg-white/10 text-[#FFF4E3] hover:bg-white/15"
                    }`}
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="font-bold opacity-80">{l.countryCode}</span>
                      <span className="truncate">{l.nativeName}</span>
                    </div>
                    {isSelected && <Check className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                );
              })}
            </div>
            <p className="text-xs font-sans text-[#FFF4E3]/70 text-center pt-1">
              {t("nav.hours_line", "Open daily 08:00-20:00")}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled && !mobileMenuOpen
            ? "bg-[#1E120B]/75 backdrop-blur-xl border-b border-[#FFF4E3]/[0.06] py-2.5 sm:py-3 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
            : "bg-transparent py-3.5 sm:py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 sm:gap-4">
            {/* Brand Logo */}
            <BrandLogo href="/" size="md" variant="cutout" theme="dark" priority />

            {/* Desktop Navigation (Balanced & Centered) */}
            <nav
              className="hidden lg:flex flex-1 items-center justify-center gap-4 xl:gap-8"
              aria-label="Main navigation"
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`text-xs uppercase tracking-[0.12em] xl:tracking-[0.14em] transition-colors relative py-1 group font-medium whitespace-nowrap ${
                      isActive ? "text-[#E3A86B]" : "text-[#FFF4E3] hover:text-[#E3A86B]"
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 bg-[#E3A86B] rounded-full transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>

            {/* Desktop Right Control: Language Switcher */}
            <div className="hidden lg:flex items-center">
              <LanguageSwitcher variant="desktop" />
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2 sm:gap-3 shrink-0">
              <LanguageSwitcher variant="mobile" />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 text-[#FFF4E3] hover:text-[#E3A86B] transition-colors rounded-full bg-[#FFF4E3]/10 border border-[#FFF4E3]/20 active:scale-95 cursor-pointer [-webkit-tap-highlight-color:transparent]"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {isMounted && typeof document !== "undefined"
        ? createPortal(mobileOverlay, document.body)
        : null}
    </>
  );
}
