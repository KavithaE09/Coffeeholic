"use client";

interface CafeDoodlesBgProps {
  variant?: "story" | "collection" | "experience" | "motion" | "gallery" | "locations";
}

export default function CafeDoodlesBg({ variant = "story" }: CafeDoodlesBgProps) {
  const isRight = variant === "story" || variant === "experience" || variant === "gallery";

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0" aria-hidden="true">
      {/* Crisp Editorial Top Divider Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#B8743A]/25 to-transparent" />

      {/* Clean Architectural Sweeping Curve + Fine Accent Line */}
      {isRight ? (
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <path
            d="M940,0 L1440,0 L1440,900 L700,900 C815,680 745,430 865,210 C910,125 925,55 940,0 Z"
            fill="#E9D8C0"
            opacity="0.42"
          />
          <path
            d="M940,0 C925,55 910,125 865,210 C745,430 815,680 700,900"
            fill="none"
            stroke="#B8743A"
            strokeWidth="1"
            opacity="0.25"
          />
        </svg>
      ) : (
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
        >
          <path
            d="M0,0 L500,0 C515,55 530,125 575,210 C695,430 625,680 740,900 L0,900 Z"
            fill="#E9D8C0"
            opacity="0.42"
          />
          <path
            d="M500,0 C515,55 530,125 575,210 C695,430 625,680 740,900"
            fill="none"
            stroke="#B8743A"
            strokeWidth="1"
            opacity="0.25"
          />
        </svg>
      )}
    </div>
  );
}
