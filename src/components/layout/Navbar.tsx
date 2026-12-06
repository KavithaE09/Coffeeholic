"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight, Check } from "lucide-react";
import BrandLogo from "@/components/common/BrandLogo";
import LanguageSwitcher from "@/components/common/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";

interface NavbarProps {
  onOpenReservation?: () => void;
}

export default function Navbar({ }: NavbarProps) {
  const { t, language, setLanguage, languages } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [bkkTime, setBkkTime] = useState("");
  const mobileScrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Bangkok",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      };
      setBkkTime(new Intl.DateTimeFormat("en-GB", options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 15000);
    return () => clearInterval(interval);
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

  const handleMobileNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (mobileScrollTimerRef.current !== null) {
      window.clearTimeout(mobileScrollTimerRef.current);
    }
    setMobileMenuOpen(false);
    // Wait ~300ms for the mobile menu close animation and body overflow restore
    mobileScrollTimerRef.current = window.setTimeout(() => {
      window.history.replaceState(null, "", href);
      window.dispatchEvent(new CustomEvent("coffeeholic:scrollto", { detail: { href } }));
      mobileScrollTimerRef.current = null;
    }, 300);
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: t("nav.philosophy", "Philosophy"), href: "#about" },
    { name: t("nav.collection", "Collection"), href: "#collection" },
    { name: t("nav.experience", "Experience"), href: "#experience" },
    { name: t("nav.motion", "Motion"), href: "#motion" },
    { name: t("nav.gallery", "Gallery"), href: "#gallery" },
    { name: t("nav.ateliers", "Cafe & Bar"), href: "#locations" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || mobileMenuOpen
        ? "bg-[#1E120B]/75 backdrop-blur-xl border-b border-[#FFF4E3]/10 py-2.5 sm:py-3 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
        : "bg-transparent py-3.5 sm:py-5"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <BrandLogo href="/" size="md" variant="combined" theme="dark" priority />

          {/* Desktop Navigation (Balanced & Centered) */}
          <nav className="hidden lg:flex flex-1 items-center justify-center gap-4 xl:gap-8" aria-label="Main navigation">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`text-xs uppercase tracking-[0.12em] xl:tracking-[0.14em] transition-colors relative py-1 group font-medium whitespace-nowrap ${isActive ? "text-[#E3A86B]" : "text-[#FFF4E3] hover:text-[#E3A86B]"
                    }`}
                >
                  {link.name}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-[#E3A86B] rounded-full transition-all duration-300 ${isActive ? "w-full" : "w-0 group-hover:w-full"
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
          <div className="flex lg:hidden items-center gap-2 sm:gap-3">
            <LanguageSwitcher variant="mobile" />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#FFF4E3] hover:text-[#E3A86B] transition-colors rounded-full bg-[#FFF4E3]/10 border border-[#FFF4E3]/20 active:scale-95"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Full-Screen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="lg:hidden fixed inset-x-0 top-[62px] bottom-0 bg-[#1E120B]/98 backdrop-blur-2xl px-6 pt-6 pb-10 overflow-y-auto flex flex-col justify-between z-40"
          >
            <div>
              <nav className="flex flex-col divide-y divide-white/10">
                {navLinks.map((link, idx) => {
                  const isActive = activeSection === link.href;
                  return (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      data-mobile-nav="true"
                      aria-current={isActive ? "location" : undefined}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      onClick={(e) => handleMobileNavClick(e, link.href)}
                      className={`group flex items-center justify-between font-serif text-2xl py-4 transition-colors ${isActive ? "text-[#E3A86B]" : "text-[#FFF4E3] hover:text-[#E3A86B]"
                        }`}
                    >
                      <span>{link.name}</span>
                      <ChevronRight className="w-5 h-5 text-[#E3A86B]/70 group-hover:translate-x-1 transition-transform" />
                    </motion.a>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#FFF4E3]/75 block">
                Language / ภาษา / Язык / 语言
              </span>
              <div className="grid grid-cols-2 gap-2">
                {languages.map((l) => {
                  const isSelected = language === l.code;
                  return (
                    <button
                      key={l.code}
                      onClick={() => setLanguage(l.code)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-mono transition-all ${isSelected
                        ? "bg-[#C98A4B] text-[#1E120B] font-semibold"
                        : "bg-white/10 text-[#FFF4E3] hover:bg-white/15"
                        }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="font-bold opacity-75">{l.countryCode}</span>
                        <span>{l.nativeName}</span>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5" />}
                    </button>
                  );
                })}
              </div>
              <div className="text-xs font-mono text-[#FFF4E3]/70 flex items-center justify-between pt-2">
                <span>{t("nav.location_time", "Pattaya, Thailand (GMT+7)")}</span>
                <span className="text-[#FFC629] font-semibold">{bkkTime}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
