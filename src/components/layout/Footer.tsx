"use client";

import { ArrowUp, Music2, MapPin, Clock, Phone, ArrowUpRight } from "lucide-react";
import { InstagramIcon, FacebookIcon } from "@/components/common/BrandIcons";
import BrandLogo from "@/components/common/BrandLogo";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-gradient-to-b from-[#160D08] via-[#21130C] to-[#0B0603] text-[#FDF9F3] pt-16 pb-10 overflow-hidden">
      {/* Top Amber Hairline Accent */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#FFA827]/60 to-transparent" />

      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[280px] bg-[#D49B55]/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10 items-start">
          {/* Column 1: Brand & Logo (5 cols) */}
          <div className="md:col-span-5 space-y-5">
            <BrandLogo href="/" size="md" variant="combined" />

            <p className="text-xs sm:text-sm text-[#E8DBCE]/80 font-light max-w-sm leading-relaxed">
              {t("footer.desc", "An architectural coffee sanctuary and twilight mixology bar founded on Japanese precision and Northern Thai single-origin terroir.")}
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#2E1E16] border border-[#D49B55]/30 flex items-center justify-center text-[#E8DBCE] hover:text-[#FFA827] hover:border-[#FFA827]/70 hover:bg-[#FFA827]/10 hover:-translate-y-0.5 transition-all duration-300 shadow-md"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#2E1E16] border border-[#D49B55]/30 flex items-center justify-center text-[#E8DBCE] hover:text-[#FFA827] hover:border-[#FFA827]/70 hover:bg-[#FFA827]/10 hover:-translate-y-0.5 transition-all duration-300 shadow-md"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href="https://spotify.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#2E1E16] border border-[#D49B55]/30 flex items-center justify-center text-[#E8DBCE] hover:text-[#FFA827] hover:border-[#FFA827]/70 hover:bg-[#FFA827]/10 hover:-translate-y-0.5 transition-all duration-300 shadow-md"
                aria-label="Spotify Cafe Playlist"
              >
                <Music2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Cafe Directory (3 cols) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[11px] uppercase font-mono tracking-[0.22em] text-[#FFA827]">
              {t("footer.directory", "Cafe Directory")}
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-[#E8DBCE]/80 font-light">
              <li>
                <a href="#about" className="group inline-flex items-center gap-2 hover:text-[#FFA827] transition-colors">
                  <span className="w-1 h-1 rounded-full bg-[#D49B55]/50 group-hover:bg-[#FFA827] transition-colors" />
                  <span>{t("footer.philosophy", "Philosophy & Terroir")}</span>
                </a>
              </li>
              <li>
                <a href="#collection" className="group inline-flex items-center gap-2 hover:text-[#FFA827] transition-colors">
                  <span className="w-1 h-1 rounded-full bg-[#D49B55]/50 group-hover:bg-[#FFA827] transition-colors" />
                  <span>{t("footer.menu", "Curated Coffee & Beverage Menu")}</span>
                </a>
              </li>
              <li>
                <a href="#experience" className="group inline-flex items-center gap-2 hover:text-[#FFA827] transition-colors">
                  <span className="w-1 h-1 rounded-full bg-[#D49B55]/50 group-hover:bg-[#FFA827] transition-colors" />
                  <span>{t("footer.experience", "Day Sanctuary • Night Bar")}</span>
                </a>
              </li>
              <li>
                <a href="#gallery" className="group inline-flex items-center gap-2 hover:text-[#FFA827] transition-colors">
                  <span className="w-1 h-1 rounded-full bg-[#D49B55]/50 group-hover:bg-[#FFA827] transition-colors" />
                  <span>{t("footer.gallery", "Visual Archive & Architecture")}</span>
                </a>
              </li>
              <li>
                <a href="#locations" className="group inline-flex items-center gap-2 hover:text-[#FFA827] transition-colors">
                  <span className="w-1 h-1 rounded-full bg-[#D49B55]/50 group-hover:bg-[#FFA827] transition-colors" />
                  <span>{t("footer.location", "Pattaya Cafe Location")}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Visit & Hours Luxury Card (4 cols) */}
          <div className="md:col-span-4 rounded-2xl bg-white/[0.03] border border-[#D49B55]/25 p-5 sm:p-6 space-y-4 backdrop-blur-sm shadow-[0_12px_36px_rgba(0,0,0,0.35)]">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-[11px] uppercase font-mono tracking-[0.22em] text-[#FFA827]">
                {t("footer.visit", "Visit & Hours")}
              </h4>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#FFA827]/15 text-[#FFA827] border border-[#FFA827]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFA827] animate-pulse" />
                {t("footer.open_daily", "Open Daily")}
              </span>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-[#E8DBCE]/85 font-light">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D49B55] shrink-0 mt-0.5" />
                <span>353/109 Moo 12, Nong Prue, Jomtien, Pattaya 20150</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#D49B55] shrink-0" />
                <span className="font-mono text-xs text-[#F5EAD9]">09:00 AM – 07:00 PM</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D49B55] shrink-0" />
                <a href="tel:+66902536659" className="font-mono text-xs hover:text-[#FFA827] transition-colors">
                  +66 90 253 6659
                </a>
              </div>
            </div>

            <a
              href="https://share.google/wxRofuOiH8JTqgQco"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#FFA827] hover:text-[#FFD580] transition-colors pt-1 group"
            >
              <span>{t("footer.directions", "Get Directions")}</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top Pill */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#D9CBB8]/55">
          <p>
            &copy; {new Date().getFullYear()} CoffeeHOLIC – Cafe &amp; Bar. {t("footer.rights", "All rights reserved.")}
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D49B55]/25 bg-white/[0.02] hover:border-[#FFA827]/60 hover:text-[#FFA827] transition-all text-[11px] font-mono uppercase tracking-wider group cursor-pointer"
          >
            <span>{t("footer.back_to_top", "Back to top")}</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-0.5 transition-transform text-[#FFA827]" />
          </button>
        </div>

        {/* Giant Watermark Typography */}
        <div className="mt-6 select-none pointer-events-none text-center">
          <p className="font-serif text-[10vw] tracking-tighter leading-none text-white/[0.025] font-black uppercase">
            COFFEEHOLIC
          </p>
        </div>
      </div>
    </footer>
  );
}
