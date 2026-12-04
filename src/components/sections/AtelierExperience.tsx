"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Coffee, GlassWater, Sparkles, Compass } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import CafeDoodlesBg from "@/components/common/CafeDoodlesBg";

interface AtelierExperienceProps {
  onOpenReservation?: () => void;
}

export default function AtelierExperience({ onOpenReservation }: AtelierExperienceProps) {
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
      image: "/assets/real/storefront-entry.jpg",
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
      image: "/assets/real/glass-facade-neon.jpg",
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
      id="experience"
      className={`relative py-16 sm:py-24 overflow-hidden transition-colors duration-700 ${
        isNight
          ? "bg-[#2B1B12] text-[#FBF3E7]"
          : "bg-[#FBF3E7] bg-paper-grain text-[#2B1B12]"
      }`}
    >
      {!isNight && <CafeDoodlesBg variant="experience" />}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header + Day/Night Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <div>
            <span
              className={`inline-block text-[11px] font-mono uppercase tracking-[0.2em] font-semibold mb-2 ${
                isNight ? "text-[#FFC629]" : "text-[#B8743A]"
              }`}
            >
              {t("exp.eyebrow", "Daylight Cafe • Night Salon")}
            </span>
            <h2
              className={`font-serif text-3xl sm:text-5xl font-semibold tracking-tight ${
                isNight ? "text-[#FBF3E7]" : "text-[#2B1B12]"
              }`}
            >
              {t("exp.section_title", "Day Slow Bar • Night Lounge.")}
            </h2>
          </div>

          <div
            className={`flex items-center rounded-full p-1.5 border shadow-sm self-start md:self-auto ${
              isNight
                ? "bg-[#1C110B] border-[#FFC629]/30"
                : "bg-[#E9D8C0]/70 border-[#B8743A]/20"
            }`}
          >
            <button
              onClick={() => setActiveMood("day")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeMood === "day"
                  ? "bg-[#B8743A] text-white font-semibold shadow-md"
                  : isNight
                  ? "text-[#E9D8C0]/75 hover:text-white"
                  : "text-[#644C3D] hover:text-[#2B1B12]"
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              {t("exp.tab_day", "Daylight Sanctuary")}
            </button>
            <button
              onClick={() => setActiveMood("night")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                activeMood === "night"
                  ? "bg-[#FFC629] text-[#2B1B12] font-semibold shadow-md"
                  : "text-[#644C3D] hover:text-[#2B1B12]"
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
            {/* Image Side */}
            <div className="lg:col-span-7">
              <div
                className={`relative aspect-[4/3] w-full min-h-[380px] sm:min-h-[460px] rounded-[28px] overflow-hidden border shadow-[0_24px_55px_-12px_rgba(43,27,18,0.22)] ${
                  isNight ? "border-[#FFC629]/30" : "border-[#E9D8C0]"
                }`}
              >
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-5 px-4 py-1.5 rounded-full bg-black/55 backdrop-blur-md text-[11px] font-mono text-[#FBF3E7] border border-white/15">
                  {current.subtitle}
                </div>
              </div>
            </div>

            {/* Content & Feature Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h3
                  className={`font-serif text-3xl sm:text-4xl font-semibold leading-tight mb-2 ${
                    isNight ? "text-[#FBF3E7]" : "text-[#2B1B12]"
                  }`}
                >
                  {current.title}
                </h3>
                <p
                  className={`text-sm leading-relaxed ${
                    isNight ? "text-[#E9D8C0]/85" : "text-[#644C3D]"
                  }`}
                >
                  {current.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {current.features.map((feat, idx) => {
                  const Icon = feat.icon;
                  return (
                    <div
                      key={idx}
                      className={`p-4 rounded-[20px] border transition-all duration-300 hover:-translate-y-1 ${
                        isNight
                          ? "bg-[#3B261A] border-[#FFC629]/20 hover:border-[#FFC629]/50"
                          : "pinterest-card"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 mb-2">
                        <div
                          className={`p-1.5 rounded-xl ${
                            isNight
                              ? "bg-[#2B1B12] text-[#FFC629]"
                              : "bg-[#FBF3E7] text-[#B8743A]"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <h4
                          className={`font-serif text-sm font-semibold ${
                            isNight ? "text-[#FBF3E7]" : "text-[#2B1B12]"
                          }`}
                        >
                          {feat.title}
                        </h4>
                      </div>
                      <p
                        className={`text-xs leading-relaxed ${
                          isNight ? "text-[#E9D8C0]/75" : "text-[#644C3D]"
                        }`}
                      >
                        {feat.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              <div
                className={`pt-4 border-t flex flex-wrap items-center justify-between gap-3 text-xs font-mono ${
                  isNight
                    ? "border-white/10 text-[#E9D8C0]/75"
                    : "border-[#E9D8C0] text-[#644C3D]"
                }`}
              >
                <span>{t("exp.walkin_note", "No reservation required for slow bar counter")}</span>
                {onOpenReservation ? (
                  <button
                    onClick={onOpenReservation}
                    className={`font-semibold underline underline-offset-4 cursor-pointer ${
                      isNight ? "text-[#FFC629]" : "text-[#B8743A]"
                    }`}
                  >
                    {t("nav.book_table", "Book a Table")}
                  </button>
                ) : (
                  <span className={isNight ? "text-[#FFC629]" : "text-[#B8743A]"}>
                    {t("exp.walkins_welcome", "Walk-ins welcome")}
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
