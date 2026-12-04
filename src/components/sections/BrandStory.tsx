"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles, Coffee, Moon } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import CafeDoodlesBg from "@/components/common/CafeDoodlesBg";

export default function BrandStory() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".story-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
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
      ref={sectionRef}
      id="about"
      className="relative py-16 sm:py-24 bg-[#FBF3E7] bg-paper-grain text-[#2B1B12] overflow-hidden"
    >
      <CafeDoodlesBg variant="story" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left: Rounded Editorial Image */}
          <div className="lg:col-span-6 story-reveal">
            <div className="relative w-full h-[420px] sm:h-[520px] lg:h-[580px] rounded-[32px] overflow-hidden border border-[#E9D8C0] shadow-[0_24px_60px_-15px_rgba(43,27,18,0.18)]">
              <Image
                src="/assets/real/storefront.jpeg"
                alt="CoffeeHOLIC Cafe & Bar - Pattaya"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center hover:scale-[1.03] transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2B1B12]/35 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 px-4 py-2 rounded-full bg-[#FBF3E7]/90 backdrop-blur-md border border-[#E9D8C0] text-xs font-mono text-[#2B1B12] shadow-sm">
                Jomtien • Pattaya
              </div>
            </div>
          </div>

          {/* Right: Editorial Narrative + 3 Pillars */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="story-reveal inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-[#E9D8C0]/70 border border-[#B8743A]/20 text-[11px] font-mono uppercase tracking-[0.2em] text-[#B8743A] font-semibold">
              <span>{t("story.eyebrow", "Our Philosophy")}</span>
            </div>

            <h2 className="story-reveal font-serif text-3xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-tight text-[#2B1B12] leading-[1.12]">
              {t("story.title", "From Sacred Highlands to Pattaya Shores")}
            </h2>

            <div className="story-reveal w-20 h-0.5 bg-[#B8743A] rounded-full" />

            <div className="story-reveal space-y-4 text-[#644C3D] text-sm sm:text-base leading-relaxed">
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

            {/* 3 Editorial Pillar Pills */}
            <div className="story-reveal grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              {pillars.map((p, idx) => {
                const Icon = p.icon;
                return (
                  <div
                    key={idx}
                    className="pinterest-card p-4 flex flex-col gap-2"
                  >
                    <div className="w-8 h-8 rounded-xl bg-[#FBF3E7] border border-[#E9D8C0] flex items-center justify-center text-[#B8743A]">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="font-serif text-sm font-semibold text-[#2B1B12]">
                      {p.title}
                    </h3>
                    <p className="text-xs text-[#644C3D] leading-snug">
                      {p.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
