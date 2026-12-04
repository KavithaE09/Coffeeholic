"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight, Check } from "lucide-react";
import MagneticButton from "@/components/common/MagneticButton";
import BrandLogo from "@/components/common/BrandLogo";
import LanguageSwitcher from "@/components/common/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";

interface NavbarProps {
  onOpenReservation: () => void;
}

export default function Navbar({ onOpenReservation }: NavbarProps) {
  const { t, language, setLanguage, languages } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bkkTime, setBkkTime] = useState("");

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
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || mobileMenuOpen
          ? "bg-[#F6E9D7]/90 backdrop-blur-xl border-b border-[#C9A27A]/35 py-2.5 sm:py-3 shadow-[0_8px_30px_rgba(43,27,18,0.08)]"
          : "bg-transparent py-3.5 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <BrandLogo href="/" size="md" variant="combined" theme="light" priority />

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-[0.14em] text-[#2B1B12]/80 hover:text-[#B8743A] transition-colors relative py-1 group font-medium"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#B8743A] rounded-full transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher variant="desktop" />
            <MagneticButton
              onClick={onOpenReservation}
              className="px-5 py-2.5 rounded-full bg-[linear-gradient(135deg,#C98A4B_0%,#8A5330_100%)] text-white text-xs font-semibold uppercase tracking-[0.14em] shadow-[0_10px_26px_-4px_rgba(138,83,48,0.45)] hover:brightness-105 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              {t("nav.book_table", "Book a Table")}
            </MagneticButton>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2 sm:gap-3">
            <LanguageSwitcher variant="mobile" />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#2B1B12] hover:text-[#B8743A] transition-colors rounded-full bg-[#E9D8C0]/70 border border-[#B8743A]/25 active:scale-95"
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
            className="lg:hidden fixed inset-x-0 top-[62px] bottom-0 bg-[#F6E9D7]/98 backdrop-blur-2xl px-6 pt-6 pb-10 overflow-y-auto flex flex-col justify-between z-40"
          >
            <div>
              <nav className="flex flex-col divide-y divide-[#E9D8C0]">
                {navLinks.map((link, idx) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={() => setMobileMenuOpen(false)}
                    className="group flex items-center justify-between font-serif text-2xl text-[#2B1B12] hover:text-[#B8743A] py-4 transition-colors"
                  >
                    <span>{link.name}</span>
                    <ChevronRight className="w-5 h-5 text-[#B8743A]/60 group-hover:translate-x-1 transition-transform" />
                  </motion.a>
                ))}
              </nav>

              <div className="mt-6">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenReservation();
                  }}
                  className="w-full py-3.5 rounded-full bg-[linear-gradient(135deg,#C98A4B_0%,#8A5330_100%)] text-white font-semibold text-xs uppercase tracking-[0.18em] shadow-[0_10px_26px_-4px_rgba(138,83,48,0.45)]"
                >
                  {t("nav.book_table", "Book a Table")}
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E9D8C0] space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.16em] text-[#4F3626] block">
                Language / ภาษา / Язык / 语言
              </span>
              <div className="grid grid-cols-2 gap-2">
                {languages.map((l) => {
                  const isSelected = language === l.code;
                  return (
                    <button
                      key={l.code}
                      onClick={() => setLanguage(l.code)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-mono transition-all ${
                        isSelected
                          ? "bg-[#B8743A] text-white font-semibold"
                          : "bg-[#E9D8C0]/60 text-[#2B1B12] hover:bg-[#E9D8C0]"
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
              <div className="text-xs font-mono text-[#644C3D] flex items-center justify-between pt-2">
                <span>{t("nav.location_time", "Pattaya, Thailand (GMT+7)")}</span>
                <span className="text-[#B8743A] font-semibold">{bkkTime}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
