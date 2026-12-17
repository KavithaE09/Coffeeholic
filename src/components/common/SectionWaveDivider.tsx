"use client";

interface SectionWaveDividerProps {
  fillColor: string;
  flip?: boolean;
}

export default function SectionWaveDivider({ fillColor, flip = false }: SectionWaveDividerProps) {
  return (
    <div
      className="relative w-full overflow-hidden leading-none pointer-events-none select-none -mt-px -mb-px z-10"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`block w-full h-9 sm:h-12 lg:h-14 ${flip ? "scale-x-[-1]" : ""}`}
      >
        <path
          d="M0,20 C240,64 520,68 780,32 C1040,-4 1260,8 1440,36 L1440,72 L0,72 Z"
          fill={fillColor}
        />
      </svg>
    </div>
  );
}
