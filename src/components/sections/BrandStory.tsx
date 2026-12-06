"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Coffee, Moon } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import CafeDoodlesBg from "@/components/common/CafeDoodlesBg";
import SectionWaveDivider from "@/components/common/SectionWaveDivider";

export default function BrandStory() {
  const { t } = useLanguage();
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const pillars = [
    {
      icon: Coffee,
      title: t("story.pillar1_title", "Omakase Tasting"),
      desc: t("story.pillar1_desc", "Japanese-inspired slow drip precision."),
    },
    {
      icon: Sparkles,
      title: t("story.pillar2_title", "Chiang Mai Lots"),
      desc: t("story.pillar2_desc", "Small-batch volcanic & highland roasts."),
    },
    {
      icon: Moon,
      title: t("story.pillar3_title", "Night Salon"),
      desc: t("story.pillar3_desc", "Intimate botanical spirits after dusk."),
    },
  ];

  return (
    <section
      data-theme="light"
      className="relative theme-section overflow-hidden"
    >
      <CafeDoodlesBg variant="story" tone="light" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 z-10">
        <span id="about" data-nav-id="#about" className="anchor-target" aria-hidden="true" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Arch-inspired Rounded Storefront Photo */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="relative w-full h-[420px] sm:h-[520px] lg:h-[580px] rounded-[32px] overflow-hidden border border-[#8A5330]/20 shadow-[0_24px_60px_-15px_rgba(43,27,18,0.18)]">
              <Image
                src="/assets/real/storefront.jpeg"
                alt="CoffeeHOLIC Cafe & Bar - Pattaya"
                fill
                quality={95}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center hover:scale-[1.03] transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B12]/35 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 px-4 py-2 rounded-full bg-[#FBF3E7]/92 backdrop-blur-md border border-[#8A5330]/20 text-xs font-mono text-[#2B1B12] shadow-sm">
                {t("story.location_badge", "Jomtien • Pattaya")}
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Narrative + 3 Pillars */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-6 flex flex-col justify-center space-y-6"
          >
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-tight theme-heading leading-[1.12]">
              {t("story.title", "From Sacred Highlands to Pattaya Shores")}
            </h2>

            <div className="w-20 h-0.5 bg-[#8A5330] rounded-full" />

            <div className="space-y-4 theme-body text-sm sm:text-base leading-relaxed">
              <p>
                {t(
                  "story.p1",
                  "CoffeeHOLIC was conceived as an architectural oasis for the uncompromising coffee aficionado. We bridge the meditative stillness of traditional Japanese slow-bar rituals with the vibrant nocturnal energy of Pattaya."
                )}
              </p>
              <p>
                {t(
                  "story.p2",
                  "Every bean is sourced from single-origin micro-lots nestled in Chiang Mai's mist-covered canopies and world-renowned volcanic terroirs. Hand-roasted in small batches, extracted at precise pressure profiles."
                )}
              </p>
            </div>

            {/* 3 Editorial Pillar Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              {pillars.map((p, idx) => {
                const Icon = p.icon;
                return (
                  <div key={idx} className="pinterest-card p-4 flex flex-col gap-2">
                    <div className="w-8 h-8 rounded-xl bg-[#FBF3E7] border border-[#8A5330]/20 flex items-center justify-center text-[#9E5B29]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif text-sm font-semibold theme-heading">
                      {p.title}
                    </h3>
                    <p className="text-xs theme-body leading-snug">{p.desc}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Smooth Wave Transition into Dark Collection Section */}
      <SectionWaveDivider fillColor="#4A2E1C" />
    </section>
  );
}
