"use client";

import { useEffect, useState } from "react";
import { Coffee, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { locationsData } from "@/data/locationsData";

export default function MobileQuickActions() {
  const { t } = useLanguage();
  const [visible, setVisible] = useState(false);
  const mapsUrl = locationsData[0].directGoogleMapsUrl;

  useEffect(() => {
    const updateVisibility = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const viewHeight = window.innerHeight;
      const nearBottom = y + viewHeight >= docHeight - 260;
      setVisible(y > 380 && !nearBottom);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <div
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
      className={`lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 transition-all duration-300 ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-[#1E120B]/90 backdrop-blur-xl border border-[#FFF4E3]/18 shadow-[0_14px_34px_rgba(0,0,0,0.45)]">
        <a
          href="#collection"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[linear-gradient(135deg,#C98A4B_0%,#8A5330_100%)] text-white text-xs font-semibold uppercase tracking-[0.1em] whitespace-nowrap shadow-sm active:scale-95 transition-transform"
        >
          <Coffee className="w-3.5 h-3.5 shrink-0" />
          <span>{t("sticky.menu", "View Menu")}</span>
        </a>
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 text-[#FFF4E3] text-xs font-medium uppercase tracking-[0.1em] whitespace-nowrap active:scale-95 transition-transform"
        >
          <MapPin className="w-3.5 h-3.5 text-[#FFC629] shrink-0" />
          <span>{t("sticky.directions", "Directions")}</span>
        </a>
      </div>
    </div>
  );
}
