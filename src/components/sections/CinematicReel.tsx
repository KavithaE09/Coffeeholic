"use client";

import { useState, useRef, useEffect } from "react";
import { Play, Pause, Maximize2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import CafeDoodlesBg from "@/components/common/CafeDoodlesBg";
import SectionWaveDivider from "@/components/common/SectionWaveDivider";

interface VideoClip {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  src: string;
  poster: string;
}

export default function CinematicReel() {
  const { t } = useLanguage();
  const clips: VideoClip[] = [
    {
      id: "beans-falling",
      title: t("reel.clip1_title", "The Roaster's Descent"),
      subtitle: t("reel.clip1_subtitle", "Slow-Motion Gravity Harvest"),
      description: t(
        "reel.clip1_desc",
        "High-altitude Chiang Mai Arabica beans roasted to medium-light profile to preserve delicate citrus aromatics."
      ),
      src: "/assets/videos/coffee-beans-falling.mp4",
      poster: "/assets/videos/posters/coffee-beans-falling.jpg",
    },
    {
      id: "espresso-pour",
      title: t("reel.clip2_title", "Liquid Gold Extraction"),
      subtitle: t("reel.clip2_subtitle", "9-Bar Chrome Group Head"),
      description: t(
        "reel.clip2_desc",
        "Extracted under 92.4°C thermal stability. Thick golden hazelnut crema coalescing into a velvet ristretto stream."
      ),
      src: "/assets/videos/espresso-extraction.mp4",
      poster: "/assets/videos/posters/espresso-extraction.jpg",
    },
    {
      id: "iced-swirl",
      title: t("reel.clip3_title", "Velvet Cloud Swirl"),
      subtitle: t("reel.clip3_subtitle", "Cold Brew Meets Milk"),
      description: t(
        "reel.clip3_desc",
        "Our signature Pattaya afternoon ritual: slow-dripped single origin espresso swirling into chilled organic milk."
      ),
      src: "/assets/videos/iced-coffee-swirl.mp4",
      poster: "/assets/videos/posters/iced-coffee-swirl.jpg",
    },
  ];

  const [activeClipId, setActiveClipId] = useState<string>(clips[0].id);
  const activeClip = clips.find((c) => c.id === activeClipId) ?? clips[0];
  const [isPlaying, setIsPlaying] = useState(true);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (isInView) {
      vid.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    } else {
      vid.pause();
    }
  }, [isInView, activeClip]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleFullscreen = () => {
    if (videoRef.current?.requestFullscreen) {
      videoRef.current.requestFullscreen();
    }
  };

  return (
    <section
      ref={sectionRef}
      data-theme="dark"
      className="relative theme-section overflow-hidden"
    >
      <CafeDoodlesBg variant="motion" tone="dark" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 z-10">
        <span id="motion" data-nav-id="#motion" className="anchor-target" aria-hidden="true" />
        {/* Section Header */}
        <div className="mb-10">
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight theme-heading">
            {t("reel.title", "The Craft in Motion.")}
          </h2>
        </div>

        {/* Master Cinema Screen */}
        <div className="relative rounded-[28px] overflow-hidden bg-[#1E120B] border border-[#FFF4E3]/15 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.5)] mb-7">
          <div className="relative aspect-video sm:aspect-[21/9] w-full overflow-hidden flex items-center justify-center">
            <video
              ref={videoRef}
              key={activeClip.src}
              src={activeClip.src}
              poster={activeClip.poster}
              preload="none"
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />

            {/* Minimal bottom gradient only for caption readability */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/70 via-black/25 to-transparent pointer-events-none" />

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-20">
              <div className="max-w-xl">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FBF3E7] mb-1">
                  {activeClip.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#E9D8C0]/90 font-light line-clamp-2">
                  {activeClip.description}
                </p>
              </div>

              <div className="flex items-center gap-2 self-start sm:self-auto">
                <button
                  onClick={togglePlay}
                  className="w-10 h-10 rounded-full bg-[#FBF3E7]/90 text-[#2B1B12] hover:bg-[#B8743A] hover:text-white flex items-center justify-center transition-all shadow-md cursor-pointer"
                  aria-label={isPlaying ? "Pause Video" : "Play Video"}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
                </button>
                <button
                  onClick={handleFullscreen}
                  className="w-10 h-10 rounded-full bg-[#FBF3E7]/90 text-[#2B1B12] hover:bg-[#B8743A] hover:text-white flex items-center justify-center transition-all shadow-md cursor-pointer"
                  aria-label="Fullscreen"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Video Selector Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {clips.map((clip) => {
            const isActive = activeClip.id === clip.id;
            return (
              <button
                key={clip.id}
                onClick={() => setActiveClipId(clip.id)}
                className={`text-left rounded-[22px] p-5 transition-all duration-300 border cursor-pointer ${isActive
                  ? "bg-[#1E120B] text-[#FFF4E3] border-[#C98A4B]/50 shadow-lg"
                  : "pinterest-card text-[#FFF4E3]"
                  }`}
              >
                <span
                  className={`text-xs font-mono uppercase tracking-[0.14em] ${isActive ? "text-[#FFC629]" : "text-[#E3A86B]"
                    }`}
                >
                  {clip.subtitle}
                </span>
                <h4 className="font-serif text-lg font-semibold mt-1 text-[#FFF4E3]">{clip.title}</h4>
                <p className="text-xs mt-1 line-clamp-2 text-[#FFF4E3]/75">
                  {clip.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Smooth Wave Transition into Cream Gallery Section */}
      <SectionWaveDivider fillColor="#FBF3E7" flip />
    </section>
  );
}
