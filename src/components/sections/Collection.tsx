"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { menuItems } from "@/data/menuData";
import { menuItemTranslations } from "@/data/menuTranslations";
import { MenuItem } from "@/types";
import { useLanguage } from "@/context/LanguageContext";
import CafeDoodlesBg from "@/components/common/CafeDoodlesBg";
import SectionWaveDivider from "@/components/common/SectionWaveDivider";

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
    "matcha-caramel",
    "avocado-coconut-fusion",
    "caramel-macchiato",
    "matcha-frappe",
    "passion-fruit-frappe",
    "iced-black-tea",
    "matcha-coconut",
    "matcha-honey-lemon",
    "latte",
    "americano",
    "espresso",
    "cappuccino",
    "mocha",
    "cocoa",
    "long-black",
    "flat-white",
    "fresh-orange-booster",
    "matcha-latte",
    "botanical-tonic-serve",
    "twilight-lounge-reserve",
    "craft-spirits-selection",
  ];

  const filteredItems =
    activeCategory === "all"
      ? [
        ...featuredRealIds
          .map((id) => menuItems.find((item) => item.id === id))
          .filter((item): item is MenuItem => Boolean(item)),
        ...menuItems.filter((item) => !featuredRealIds.includes(item.id)),
      ]
      : menuItems.filter((item) => item.category === activeCategory);

  const displayedItems = isExpanded ? filteredItems : filteredItems.slice(0, 6);
  const hasMore = filteredItems.length > 6;

  const getItemName = (item: MenuItem) => {
    if (language !== "en") {
      const translated = menuItemTranslations[item.id]?.[language]?.name;
      if (translated) return translated;
      if (language === "th") return item.thaiName || item.name;
      if (language === "ru") return item.ruName || item.name;
      if (language === "zh") return item.zhName || item.name;
    }
    return item.name;
  };

  const getItemOrigin = (item: MenuItem) => {
    if (language !== "en") {
      return menuItemTranslations[item.id]?.[language]?.origin || item.origin;
    }
    return item.origin;
  };

  const getItemDescription = (item: MenuItem) => {
    if (language !== "en") {
      return menuItemTranslations[item.id]?.[language]?.description || item.description || "";
    }
    return item.description || "";
  };

  const getItemNotes = (item: MenuItem) => {
    if (language !== "en") {
      return menuItemTranslations[item.id]?.[language]?.notes || item.notes || [];
    }
    return item.notes || [];
  };

  const getServingTemp = (temp: string) => {
    if (temp === "Both" || temp === "Hot & Cold") return t("temp.both", "Hot / Iced");
    if (temp === "Hot") return t("temp.hot", "Hot Only");
    if (temp === "Iced") return t("temp.iced", "Iced Only");
    if (temp === "Frappe") return t("temp.frappe", "Frappe");
    if (temp === "Sparkling") return t("temp.sparkling", "Sparkling");
    return temp;
  };

  return (
    <section
      data-theme="dark"
      className="relative theme-section overflow-hidden"
    >
      <CafeDoodlesBg variant="collection" tone="dark" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
        <span id="collection" data-nav-id="#collection" className="anchor-target" aria-hidden="true" />
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight theme-heading">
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
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${activeCategory === cat.id
                  ? "btn-caramel font-semibold"
                  : "bg-[#FFF4E3]/10 text-[#FFF4E3]/80 border border-[#FFF4E3]/15 hover:border-[#E3A86B] hover:text-[#FFF4E3]"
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
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#2B1B12]/40">
                  <Image
                    src={item.image}
                    alt={getItemName(item)}
                    fill
                    quality={82}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                  />
                </div>

                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold theme-heading group-hover:text-[#E3A86B] transition-colors leading-snug">
                        {getItemName(item)}
                      </h3>
                      <div className="text-right shrink-0">
                        {item.priceHotTHB && item.priceIcedTHB ? (
                          <div className="text-xs sm:text-sm font-mono text-[#E3A86B] font-semibold whitespace-nowrap">
                            <span className="text-[#FFF4E3]/70 text-xs">{t("common.hot", "HOT")} </span>฿{item.priceHotTHB}
                            <span className="text-[#FFF4E3]/30 mx-1">/</span>
                            <span className="text-[#FFF4E3]/70 text-xs">{t("common.iced", "ICED")} </span>฿{item.priceIcedTHB}
                          </div>
                        ) : item.priceTHB ? (
                          <span className="font-mono text-base font-semibold text-[#E3A86B]">
                            ฿{item.priceTHB}
                          </span>
                        ) : (
                          <span className="font-mono text-xs uppercase tracking-wider text-[#E3A86B] px-2.5 py-0.5 rounded-full bg-[#E3A86B]/12 border border-[#E3A86B]/30">
                            {t("collection.house_special", "Signature")}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-xs font-mono text-[#C98A4B] tracking-wider mb-2">
                      {getItemOrigin(item)}
                    </p>

                    <p className="text-xs sm:text-sm theme-body line-clamp-2 leading-relaxed mb-4">
                      {getItemDescription(item)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#FFF4E3]/12 flex items-center justify-between">
                    <span className="text-xs font-mono text-[#FFF4E3]/70">
                      {item.servingTemp === "Both" || item.servingTemp === "Hot & Cold"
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

                    <span className="text-xs font-mono uppercase tracking-wider text-[#E3A86B] group-hover:translate-x-1 transition-transform font-semibold">
                      {t("collection.details", "Details")} &rarr;
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {hasMore && (
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="btn-caramel px-8 py-3.5 rounded-full font-semibold text-xs uppercase tracking-[0.2em] flex items-center gap-3 cursor-pointer"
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

      {/* Smooth Wave Transition into Cream Experience Section */}
      <SectionWaveDivider fillColor="#FBF3E7" flip />

      {/* Compact Product Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="fixed inset-0 bg-[#1E120B]/80 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-sm bg-[#2B1B12] border border-[#FFF4E3]/20 rounded-[28px] overflow-hidden shadow-2xl z-10 text-[#FFF4E3]"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={selectedProduct.image}
                  alt={getItemName(selectedProduct)}
                  fill
                  quality={85}
                  sizes="400px"
                  className="object-cover"
                />
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-[#1E120B]/80 text-[#FFF4E3] hover:bg-[#C98A4B] transition-colors text-base cursor-pointer"
                  aria-label="Close modal"
                >
                  &times;
                </button>
              </div>

              <div className="p-5 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-xs uppercase font-mono tracking-[0.16em] text-[#E3A86B] font-semibold">
                      {getItemOrigin(selectedProduct)}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-[#FFF4E3] mt-0.5 leading-tight">
                      {getItemName(selectedProduct)}
                    </h3>
                    <p className="text-xs text-[#FFF4E3]/70 font-mono mt-0.5">
                      {selectedProduct.servingTemp === "Both" || selectedProduct.servingTemp === "Hot & Cold"
                        ? t("collection.hot_iced_available", "Hot & Iced Available")
                        : `${getServingTemp(selectedProduct.servingTemp)} • ${t("collection.served", "Served")}`}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    {selectedProduct.priceHotTHB && selectedProduct.priceIcedTHB ? (
                      <div className="font-mono text-sm font-bold text-[#E3A86B] leading-snug">
                        <div><span className="text-xs text-[#FFF4E3]/70 mr-1 font-normal">{t("common.hot", "HOT")}</span>฿{selectedProduct.priceHotTHB}</div>
                        <div><span className="text-xs text-[#FFF4E3]/70 mr-1 font-normal">{t("common.iced", "ICED")}</span>฿{selectedProduct.priceIcedTHB}</div>
                      </div>
                    ) : selectedProduct.priceTHB ? (
                      <span className="font-mono text-lg font-bold text-[#E3A86B]">
                        ฿{selectedProduct.priceTHB}
                      </span>
                    ) : (
                      <span className="font-mono text-xs uppercase tracking-wider text-[#E3A86B] px-2.5 py-1 rounded-full bg-[#E3A86B]/12 border border-[#E3A86B]/30">
                        {t("collection.house_special", "Signature")}
                      </span>
                    )}
                  </div>
                </div>

                {getItemDescription(selectedProduct) && (
                  <p className="text-xs text-[#FFF4E3]/75 leading-relaxed line-clamp-2">
                    {getItemDescription(selectedProduct)}
                  </p>
                )}

                {getItemNotes(selectedProduct).length > 0 && (
                  <div className="pt-2 border-t border-[#FFF4E3]/12 flex flex-wrap gap-1.5">
                    {getItemNotes(selectedProduct).map((note, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-full text-xs font-mono text-[#E3A86B] bg-[#FFF4E3]/10 border border-[#FFF4E3]/15"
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
