"use client";

import { motion } from "framer-motion";
import { Star, Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function BrandTicker() {
  const { t } = useLanguage();

  const items = [
    t("ticker.omakase", "Omakase Tasting"),
    t("ticker.cocktails", "Signature Beverages"),
    t("ticker.night_salon", "Night Salon"),
    t("ticker.hours", "Open Daily • 08:00–20:00"),
    t("ticker.brand", "CoffeeHolic Pattaya"),
   
  ];

  const duplicated = [...items, ...items, ...items, ...items];

  return (
    <div className="relative w-full bg-[#1E120B] select-none z-20">
      <div className="relative w-full overflow-hidden border-y border-[#FFF4E3]/12 py-3.5">
        <div className="absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#1E120B] to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#1E120B] to-transparent z-10 pointer-events-none" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 30,
          }}
          className="flex whitespace-nowrap gap-8 sm:gap-10 items-center w-max"
        >
          {duplicated.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-4 text-xs font-mono uppercase tracking-[0.18em] text-[#FFF4E3]"
            >
              <span className="hover:text-[#E3A86B] transition-colors font-medium">{item}</span>
              {idx % 2 === 0 ? (
                <Star className="w-3.5 h-3.5 text-[#FFC629] fill-[#FFC629]" />
              ) : (
                <Sparkles className="w-3.5 h-3.5 text-[#C98A4B]" />
              )}
            </div>
          ))}
        </motion.div>
      </div>

      {/* Smooth wave transition into Cream Philosophy section */}
      <div className="relative w-full overflow-hidden leading-none pointer-events-none">
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" className="block w-full h-8 sm:h-11">
          <path d="M0,18 C320,56 760,4 1440,34 L1440,56 L0,56 Z" fill="#FBF3E7" />
        </svg>
      </div>
    </div>
  );
}
