"use client";

import Image from "next/image";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface BrandLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "cutout" | "combined" | "badge";
  theme?: "light" | "dark";
  showTagline?: boolean;
  priority?: boolean;
  href?: string;
}

export default function BrandLogo({
  className = "",
  size = "md",
  variant = "combined",
  theme = "light",
  showTagline = true,
  priority = false,
  href,
}: BrandLogoProps) {
  const { t } = useLanguage();
  // Dimension presets for the cutout image (aspect ratio ~ 1.71 : 1)
  const dimensions = {
    sm: { width: 100, height: 42, text: "text-base", subText: "text-[8px]" },
    md: { width: 130, height: 52, text: "text-lg", subText: "text-[9px]" },
    lg: { width: 170, height: 68, text: "text-2xl", subText: "text-[10px]" },
    xl: { width: 240, height: 96, text: "text-3xl", subText: "text-xs" },
  };

  const dim = dimensions[size];

  const content = (
    <div
      className={`group inline-flex items-center gap-3 select-none transition-transform duration-300 hover:scale-[1.02] ${className}`}
    >
      {/* Authentic Transparent Neon Cutout Asset */}
      <div
        className="relative flex-shrink-0 transition-all duration-300 group-hover:brightness-110 w-[82px] h-[33px] min-[375px]:w-[96px] min-[375px]:h-[38px] sm:w-[125px] sm:h-[50px]"
      >
        <Image
          src="/assets/logo/coffeeholic-cutout.webp"
          alt="CoffeeHOLIC Cafe & Bar Pattaya"
          fill
          quality={82}
          loading={priority ? "eager" : "lazy"}
          sizes="(max-width: 640px) 180px, 260px"
          className="object-contain filter drop-shadow-[0_0_12px_rgba(255,168,39,0.45)] group-hover:drop-shadow-[0_0_20px_rgba(255,168,39,0.7)] transition-all duration-300"
        />
      </div>

      {/* Editorial Typographic Companion for "combined" variant */}
      {variant === "combined" && (
        <div
          className={`hidden sm:flex flex-col justify-center border-l pl-3 ${
            theme === "light" ? "border-[#B8743A]/35" : "border-[#FFC629]/30"
          }`}
        >
          <div className="flex items-center gap-1.5">
            <span
              className={`font-serif tracking-wider font-semibold leading-tight ${dim.text} ${
                theme === "light" ? "text-[#2B1B12]" : "text-[#FBF3E7]"
              }`}
            >
              COFFEE{" "}
              <span
                className={`italic font-medium ${
                  theme === "light" ? "text-[#B8743A]" : "text-[#FFC629]"
                }`}
              >
                HOLIC
              </span>
            </span>
          </div>

          {showTagline && (
            <div className="flex items-center gap-1.5 mt-0.5">
              <span
                className={`font-mono uppercase tracking-[0.22em] font-medium ${dim.subText} ${
                  theme === "light" ? "text-[#644C3D]" : "text-[#E9D8C0]/80"
                }`}
              >
                {t("brand.tagline", "Cafe & Bar • Pattaya")}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#FFC629] animate-pulse" />
            </div>
          )}
        </div>
      )}

      {/* Minimalist Badge variant */}
      {variant === "badge" && (
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FFA827]/10 border border-[#FFA827]/25 text-[10px] font-mono uppercase tracking-wider text-[#FFA827]">
          <Sparkles className="w-3 h-3 text-[#FFA827]" />
          <span>Jomtien</span>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block focus:outline-none">
        {content}
      </Link>
    );
  }

  return content;
}

