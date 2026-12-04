"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { menuItems } from "@/data/menuData";
import { MenuItem } from "@/types";
import { useLanguage } from "@/context/LanguageContext";
import CafeDoodlesBg from "@/components/common/CafeDoodlesBg";

export default function Collection() {
  const { t, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const categories = [
    { id: "all", label: t("collection.tab_all", "All Items") },
    { id: "caffeine", label: t("collection.tab_caffeine", "Caffeine Stimulants") },
    { id: "iced", label: t("collection.tab_iced", "Daily Dose of Iced") },
    { id: "frappe", label: t("collection.tab_frappe", "First Aid Fusion Frappe") },
    { id: "fizzy", label: t("collection.tab_fizzy", "Fizzy Antidote") },
    { id: "bar", label: t("collection.tab_bar", "Evening Bar") },
  ];

  const featuredRealIds = [
    "fresh-orange-booster",
    "matcha-latte",
    "botanical-tonic-serve",
    "twilight-lounge-reserve",
    "craft-spirits-selection",
  ];

  const filteredItems =
    activeCategory === "all"
      ? [
          ...menuItems.filter((item) => featuredRealIds.includes(item.id)),
          ...menuItems.filter((item) => !featuredRealIds.includes(item.id)),
        ]
      : menuItems.filter((item) => item.category === activeCategory);

  const displayedItems = isExpanded ? filteredItems : filteredItems.slice(0, 6);
  const hasMore = filteredItems.length > 6;

  const getItemName = (item: MenuItem) => {
    if (language === "th") return item.thaiName || item.name;
    if (language === "ru") return item.ruName || item.name;
    if (language === "zh") return item.zhName || item.name;
    return item.name;
  };

  const getServingTemp = (temp: string) => {
    if (temp === "Both") return t("temp.both", "Hot / Iced");
    if (temp === "Hot") return t("temp.hot", "Hot");
    if (temp === "Iced") return t("temp.iced", "Iced");
    if (temp === "Frappe") return t("temp.frappe", "Frappe");
    if (temp === "Sparkling") return t("temp.sparkling", "Sparkling");
    return temp;
  };

  return (
    <section
      id="collection"
      className="relative py-16 sm:py-24 bg-[#FBF3E7] bg-paper-grain text-[#2B1B12] overflow-hidden"
    >
      <CafeDoodlesBg variant="collection" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span className="inline-block text-[11px] font-mono uppercase tracking-[0.2em] text-[#B8743A] font-semibold mb-2">
              {t("collection.eyebrow", "Curated Menu")}
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#2B1B12]">
              {t("collection.title", "Single-Origin Brews & Crafted Beverages")}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setIsExpanded(false);
                }}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-[#B8743A] text-white font-semibold shadow-[0_6px_18px_rgba(184,116,58,0.28)]"
                    : "bg-[#FFFDF9] text-[#644C3D] border border-[#E9D8C0] hover:border-[#B8743A] hover:text-[#2B1B12]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Pinterest-Style Rounded Card Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence>
            {displayedItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelectedProduct(item)}
                className="pinterest-card group relative overflow-hidden cursor-pointer flex flex-col justify-between"
              >
                {/* Product Image Container */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E9D8C0]/40">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                  />
                </div>

                {/* Product Info */}
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#2B1B12] group-hover:text-[#B8743A] transition-colors leading-snug">
                        {getItemName(item)}
                      </h3>
                      <div className="text-right shrink-0">
                        {item.priceHotTHB && item.priceIcedTHB ? (
                          <div className="text-xs sm:text-sm font-mono text-[#B8743A] font-semibold whitespace-nowrap">
                            <span className="text-[#644C3D] text-[10px]">{t("common.hot", "HOT")} </span>฿{item.priceHotTHB}
                            <span className="text-[#E9D8C0] mx-1">/</span>
                            <span className="text-[#644C3D] text-[10px]">{t("common.iced", "ICED")} </span>฿{item.priceIcedTHB}
                          </div>
                        ) : (
                          <span className="font-mono text-base font-semibold text-[#B8743A]">
                            ฿{item.priceTHB}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-xs font-mono text-[#B8743A] tracking-wider mb-2">
                      {item.origin}
                    </p>

                    <p className="text-xs sm:text-sm text-[#644C3D] line-clamp-2 leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#E9D8C0]/80 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-[#644C3D]">
                      {item.servingTemp === "Both"
                        ? t("collection.hot_iced", "Hot & Iced")
                        : item.servingTemp === "Hot"
                        ? t("collection.hot_only", "Hot Only")
                        : item.servingTemp === "Iced"
                        ? t("collection.iced_only", "Iced Only")
                        : item.servingTemp === "Frappe"
                        ? t("collection.frappe_blended", "Frappe Blended")
                        : item.servingTemp === "Sparkling"
                        ? t("collection.sparkling_soda", "Sparkling Soda")
                        : item.servingTemp}
                    </span>

                    <span className="text-xs font-mono uppercase tracking-wider text-[#B8743A] group-hover:translate-x-1 transition-transform font-semibold">
                      {t("collection.details", "Details")} &rarr;
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Explore Full Menu / Show Less Button */}
        {hasMore && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="px-8 py-3.5 rounded-full bg-[#2B1B12] hover:bg-[#B8743A] text-[#FBF3E7] font-semibold text-xs uppercase tracking-[0.2em] transition-all duration-300 shadow-md flex items-center gap-3 cursor-pointer"
            >
              <span>
                {isExpanded
                  ? t("collection.show_less", "Show Less")
                  : `${t("collection.explore_full", "Explore Full Menu")} (${filteredItems.length})`}
              </span>
              <span className={`transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}>
                ↓
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Compact Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-[#2B1B12]/70 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-sm bg-[#FFFDF9] border border-[#E9D8C0] rounded-[28px] overflow-hidden shadow-2xl z-10 text-[#2B1B12]"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  fill
                  sizes="400px"
                  className="object-cover"
                />
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-[#2B1B12]/75 text-white hover:bg-[#B8743A] transition-colors text-base cursor-pointer"
                  aria-label="Close modal"
                >
                  &times;
                </button>
              </div>

              <div className="p-5 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-[#B8743A] font-semibold">
                      {selectedProduct.origin}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-[#2B1B12] mt-0.5 leading-tight">
                      {getItemName(selectedProduct)}
                    </h3>
                    <p className="text-[10px] text-[#644C3D] font-mono mt-0.5">
                      {selectedProduct.servingTemp === "Both"
                        ? t("collection.hot_iced_available", "Hot & Iced Available")
                        : `${getServingTemp(selectedProduct.servingTemp)} ${t("collection.served", "Served")}`}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    {selectedProduct.priceHotTHB && selectedProduct.priceIcedTHB ? (
                      <div className="font-mono text-sm font-bold text-[#B8743A] leading-snug">
                        <div><span className="text-[9px] text-[#644C3D] mr-0.5 font-normal">{t("common.hot", "HOT")}</span>฿{selectedProduct.priceHotTHB}</div>
                        <div><span className="text-[9px] text-[#644C3D] mr-0.5 font-normal">{t("common.iced", "ICED")}</span>฿{selectedProduct.priceIcedTHB}</div>
                      </div>
                    ) : (
                      <span className="font-mono text-lg font-bold text-[#B8743A]">
                        ฿{selectedProduct.priceTHB}
                      </span>
                    )}
                  </div>
                </div>

                {selectedProduct.description && (
                  <p className="text-xs text-[#644C3D] leading-relaxed line-clamp-2">
                    {selectedProduct.description}
                  </p>
                )}

                {selectedProduct.notes && selectedProduct.notes.length > 0 && (
                  <div className="pt-2 border-t border-[#E9D8C0] flex flex-wrap gap-1.5">
                    {selectedProduct.notes.map((note, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider text-[#B8743A] bg-[#FBF3E7] border border-[#E9D8C0]"
                      >
                        {note}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
