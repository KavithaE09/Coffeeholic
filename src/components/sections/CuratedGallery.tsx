"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { galleryItems } from "@/data/galleryData";
import { GalleryItem } from "@/types";
import { Heart, Maximize2, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import CafeDoodlesBg from "@/components/common/CafeDoodlesBg";

const MASONRY_ASPECTS = [
  "aspect-[3/4]",
  "aspect-[4/3]",
  "aspect-[4/5]",
  "aspect-[4/3]",
  "aspect-[3/4]",
  "aspect-[4/5]",
];

export default function CuratedGallery() {
  const { t } = useLanguage();
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  const toggleSave = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="gallery"
      className="relative py-16 sm:py-24 bg-[#FBF3E7] bg-paper-grain text-[#2B1B12] overflow-hidden"
    >
      <CafeDoodlesBg variant="gallery" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="mb-10">
          <span className="inline-block text-[11px] font-mono uppercase tracking-[0.2em] text-[#B8743A] font-semibold mb-2">
            {t("gallery.eyebrow", "Moodboard & Archive")}
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#2B1B12]">
            {t("gallery.title", "Scenes from the Cafe.")}
          </h2>
        </div>

        {/* Pinterest-Style Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryItems.map((item, index) => {
            const isSaved = !!savedIds[item.id];
            const aspectClass = MASONRY_ASPECTS[index % MASONRY_ASPECTS.length];

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                onClick={() => setActiveItem(item)}
                className={`w-full break-inside-avoid group relative rounded-[24px] overflow-hidden cursor-pointer border border-[#E9D8C0] shadow-[0_14px_34px_-12px_rgba(43,27,18,0.16)] ${aspectClass}`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                />

                {/* Subtle bottom gradient for caption */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#2B1B12]/80 via-[#2B1B12]/30 to-transparent pointer-events-none" />

                {/* Pinterest Hover Controls: Save Heart + Zoom */}
                <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
                  <button
                    onClick={(e) => toggleSave(e, item.id)}
                    aria-label={isSaved ? "Unsave photo" : "Save photo"}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 backdrop-blur-md transition-all cursor-pointer ${
                      isSaved
                        ? "bg-[#B8743A] text-white opacity-100"
                        : "bg-[#FBF3E7]/90 text-[#2B1B12] opacity-0 group-hover:opacity-100 hover:bg-[#B8743A] hover:text-white"
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isSaved ? "fill-current" : ""}`} />
                    <span>{isSaved ? t("gallery.saved", "Saved") : t("gallery.save", "Save")}</span>
                  </button>

                  <span className="w-8 h-8 rounded-full bg-[#FBF3E7]/90 backdrop-blur-md flex items-center justify-center text-[#2B1B12] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Caption */}
                <div className="absolute bottom-4 left-5 right-5 z-10">
                  <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#FFC629]">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg sm:text-xl text-[#FBF3E7] font-semibold leading-snug">
                    {t(`gallery.${item.id}.title`, item.title)}
                  </h3>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItem(null)}
              className="fixed inset-0 bg-[#2B1B12]/85 backdrop-blur-lg"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative max-w-3xl w-full bg-[#FFFDF9] border border-[#E9D8C0] rounded-[28px] overflow-hidden shadow-2xl z-10 text-[#2B1B12]"
            >
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src={activeItem.image}
                  alt={activeItem.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="object-cover"
                />
                <button
                  onClick={() => setActiveItem(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-[#2B1B12]/80 text-white hover:bg-[#B8743A] transition-colors cursor-pointer"
                  aria-label="Close lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-[#B8743A] uppercase tracking-wider font-semibold">
                    {activeItem.category} • CoffeeHOLIC Archive
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-[#2B1B12]">
                    {t(`gallery.${activeItem.id}.title`, activeItem.title)}
                  </h3>
                  <p className="text-xs text-[#644C3D] mt-1">
                    {t(`gallery.${activeItem.id}.subtitle`, activeItem.subtitle)}
                  </p>
                </div>
                <button
                  onClick={() => setActiveItem(null)}
                  className="px-5 py-2 rounded-full border border-[#E9D8C0] text-xs uppercase tracking-wider text-[#2B1B12] hover:border-[#B8743A] hover:text-[#B8743A] cursor-pointer"
                >
                  {t("common.close", "Close")}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
