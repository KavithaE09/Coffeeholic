"use client";

interface CafeDoodlesBgProps {
  variant?: "story" | "collection" | "experience" | "motion" | "gallery" | "locations";
}

export default function CafeDoodlesBg({ variant = "story" }: CafeDoodlesBgProps) {
  const isRight = variant === "story" || variant === "experience" || variant === "gallery";

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0" aria-hidden="true">
      {/* Crisp Editorial Top Divider Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C4A77D]/45 to-transparent" />

      {/* Clean Architectural Sweeping Curve + Fine Accent Line (No Clutter) */}
      {isRight ? (
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <path
            d="M920,0 L1440,0 L1440,900 L680,900 C800,680 730,430 850,210 C895,125 905,55 920,0 Z"
            fill="#EAD9C3"
            opacity="0.45"
          />
          <path
            d="M920,0 C905,55 895,125 850,210 C730,430 800,680 680,900"
            fill="none"
            stroke="#C4A77D"
            strokeWidth="1.25"
            opacity="0.45"
          />
        </svg>
      ) : (
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <path
            d="M0,0 L520,0 C535,55 545,125 590,210 C710,430 640,680 760,900 L0,900 Z"
            fill="#EAD9C3"
            opacity="0.45"
          />
          <path
            d="M520,0 C535,55 545,125 590,210 C710,430 640,680 760,900"
            fill="none"
            stroke="#C4A77D"
            strokeWidth="1.25"
            opacity="0.45"
          />
        </svg>
      )}
    </div>
  );
}
