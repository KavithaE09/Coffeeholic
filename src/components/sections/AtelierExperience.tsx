"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Coffee, GlassWater, Sparkles, Compass } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import CafeDoodlesBg from "@/components/common/CafeDoodlesBg";
import SectionWaveDivider from "@/components/common/SectionWaveDivider";

interface AtelierExperienceProps {
  onOpenReservation?: () => void;
}

export default function AtelierExperience({ }: AtelierExperienceProps) {
  const { t } = useLanguage();
  const [activeMood, setActiveMood] = useState<"day" | "night">("day");
  const isNight = activeMood === "night";

  const moodData = {
    day: {
      title: t("exp.day_title", "Daylight Sanctuary"),
      subtitle: t("exp.day_subtitle", "08:00 AM – 05:00 PM • Slow Bar & Work Cafe"),
      description: t(
        "exp.day_desc",
        "Bathed in natural morning coastal sunlight, our cafe invites stillness, focus, and sensory delight. Watch baristas orchestrate delicate pour-overs and matcha ceremonies with whisper-quiet precision."
      ),
      image: "/assets/cafe6.webp",
      features: [
        {
          icon: Coffee,
          title: t("exp.day_f1_title", "Omakase Tasting"),
          desc: t("exp.day_f1_desc", "Guided 3-course single origin pour-over flight"),
        },
        {
          icon: Compass,
          title: t("exp.day_f2_title", "Slow Drip Ritual"),
          desc: t("exp.day_f2_desc", "Cold brew extraction dripping over 12 hours"),
        },
        {
          icon: Sparkles,
          title: t("exp.day_f3_title", "Cozy Workspace"),
          desc: t("exp.day_f3_desc", "High-speed Wi-Fi and warm timber tables"),
        },
        {
          icon: Sun,
          title: t("exp.day_f4_title", "Morning Pastries"),
          desc: t("exp.day_f4_desc", "Artisanal croissants & French viennoiserie"),
        },
      ],
    },
    night: {
      title: t("exp.night_title", "The Night Salon"),
      subtitle: t("exp.night_subtitle", "05:00 PM – Late • Botanical Bar & Lounge"),
      description: t(
        "exp.night_desc",
        "As twilight settles over Jomtien, warm amber illumination transforms CoffeeHOLIC into an intimate night salon. Discover coffee-infused mixology, botanical citrus tonics, and curated single malts."
      ),
      image: "/assets/real/chain-lamp-lounge.jpg",
      features: [
        {
          icon: GlassWater,
          title: t("exp.night_f1_title", "Botanical Tonics"),
          desc: t("exp.night_f1_desc", "Artisanal gin & citrus served over hand-carved ice"),
        },
        {
          icon: Moon,
          title: t("exp.night_f2_title", "Curated Spirits"),
          desc: t("exp.night_f2_desc", "Small-batch single malts & espresso infusions"),
        },
        {
          icon: Sparkles,
          title: t("exp.night_f3_title", "Amber Lounge Vibe"),
          desc: t("exp.night_f3_desc", "Warm designer lighting & curated lounge playlists"),
        },
        {
          icon: Coffee,
          title: t("exp.night_f4_title", "Late Espresso"),
          desc: t("exp.night_f4_desc", "Precision extractions & signature cold drips"),
        },
      ],
    },
  };

  const current = moodData[activeMood];

  return (
    <section
      data-theme={isNight ? "dark" : "light"}
      className="relative theme-section overflow-hidden transition-colors duration-500"
    >
      <CafeDoodlesBg variant="experience" tone={isNight ? "dark" : "light"} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
        <span id="experience" data-nav-id="#experience" className="anchor-target" aria-hidden="true" />
        {/* Section Header + Day/Night Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight theme-heading">
              {t("exp.section_title", "Day Slow Bar • Night Lounge.")}
            </h2>
          </div>

          <div
            className={`flex items-center rounded-full p-1.5 border shadow-sm self-start md:self-auto ${isNight
              ? "border-[#FFF4E3]/15 bg-[#1E120B]/55"
              : "border-[#8A5330]/20 bg-white/75"
              }`}
          >
            <button
              onClick={() => setActiveMood("day")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${activeMood === "day"
                ? "btn-caramel font-semibold"
                : isNight
                  ? "text-[#FFF4E3]/75 hover:text-[#FFF4E3]"
                  : "text-[#5A4130] hover:text-[#2B1B12]"
                }`}
            >
              <Sun className="w-3.5 h-3.5" />
              {t("exp.tab_day", "Daylight Sanctuary")}
            </button>
            <button
              onClick={() => setActiveMood("night")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${activeMood === "night"
                ? "bg-[#FFC629] text-[#1E120B] font-semibold shadow-md"
                : "text-[#5A4130] hover:text-[#2B1B12]"
                }`}
            >
              <Moon className="w-3.5 h-3.5" />
              {t("exp.tab_night", "Night Salon")}
            </button>
          </div>
        </div>

        {/* Split Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMood}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.45, ease: "easeInOut" }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            {/* Image Side — compact 3:4 portrait so full photo stays visible at balanced height */}
            <div className="lg:col-span-5 flex justify-center">
              <div
                className={`relative aspect-[3/4] w-full max-w-[320px] sm:max-w-[360px] rounded-[28px] overflow-hidden border shadow-[0_24px_55px_-12px_rgba(43,27,18,0.22)] ${isNight ? "border-[#FFF4E3]/15 bg-[#1E120B]" : "border-[#8A5330]/20 bg-[#2B1B12]"
                  }`}
              >
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 340px, 360px"
                  className="object-contain object-center"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto px-4 py-1.5 rounded-full bg-[#1E120B]/75 backdrop-blur-md text-xs font-mono text-[#FFF4E3] border border-white/15">
                  {current.subtitle}
                </div>
              </div>
            </div>

            {/* Content & Feature Cards */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold leading-tight mb-2 theme-heading">
                  {current.title}
                </h3>
                <p className="text-sm leading-relaxed theme-body">
                  {current.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {current.features.map((feat, idx) => {
                  const Icon = feat.icon;
                  return (
                    <div key={idx} className="pinterest-card p-4">
                      <div className="flex items-center gap-2.5 mb-2">
                        <div
                          className={`p-1.5 rounded-xl ${isNight
                            ? "bg-[#FFF4E3]/10 text-[#FFC629]"
                            : "bg-[#FBF3E7] text-[#9E5B29]"
                            }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <h4 className="font-serif text-sm font-semibold theme-heading">
                          {feat.title}
                        </h4>
                      </div>
                      <p className="text-xs leading-relaxed theme-body">{feat.desc}</p>
                    </div>
                  );
                })}
              </div>

              <div
                className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 text-xs font-mono theme-body ${isNight ? "border-[#FFF4E3]/12" : "border-[#8A5330]/20"
                  }`}
              >
                <span>{t("exp.walkin_note", "No reservation required for slow bar counter")}</span>
                <span className="theme-accent font-semibold">
                  {t("exp.walkins_welcome", "Walk-ins welcome")}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Smooth Wave Transition into Dark Motion Section */}
      <SectionWaveDivider fillColor="#4A2E1C" />
    </section>
  );
}
