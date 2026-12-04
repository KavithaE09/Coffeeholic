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
    t("ticker.google_verified", "5.0 ★ Google Verified"),
  ];

  const duplicated = [...items, ...items, ...items, ...items];

  return (
    <div className="relative w-full overflow-hidden bg-[#E9D8C0]/65 border-y border-[#B8743A]/20 py-3.5 select-none z-20">
      <div className="absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#FBF3E7] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#FBF3E7] to-transparent z-10 pointer-events-none" />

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
            className="flex items-center gap-4 text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-[#2B1B12]"
          >
            <span className="hover:text-[#B8743A] transition-colors font-medium">{item}</span>
            {idx % 2 === 0 ? (
              <Star className="w-3 h-3 text-[#B8743A] fill-[#FFC629]" />
            ) : (
              <Sparkles className="w-3 h-3 text-[#B8743A]" />
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
