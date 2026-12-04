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
    <div className="relative w-full overflow-hidden bg-gradient-to-r from-[#E8CFAE]/90 via-[#DFBC93]/90 to-[#E8CFAE]/90 border-y border-[#8A5330]/20 py-3.5 select-none z-20">
      <div className="absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-[#E8CFAE] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-[#E8CFAE] to-transparent z-10 pointer-events-none" />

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
            className="flex items-center gap-4 text-xs font-mono uppercase tracking-[0.18em] text-[#2B1B12]"
          >
            <span className="hover:text-[#8A5330] transition-colors font-medium">{item}</span>
            {idx % 2 === 0 ? (
              <Star className="w-3.5 h-3.5 text-[#8A5330] fill-[#FFC629]" />
            ) : (
              <Sparkles className="w-3.5 h-3.5 text-[#8A5330]" />
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
