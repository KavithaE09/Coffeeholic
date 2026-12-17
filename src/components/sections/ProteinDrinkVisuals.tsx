"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { DrinkParticleKind, ProteinDrink } from "@/data/proteinDrinksData";

interface ProteinDrinkVisualProps {
  drink: ProteinDrink;
  alt: string;
  size?: "stage" | "thumb";
  className?: string;
}

/**
 * Renders the drink visual: automatically uses the configured transparent PNG
 * if `drink.image` is set, otherwise renders a high-craft poster-accurate
 * temporary SVG fluted iced glass illustration.
 */
export function ProteinDrinkVisual({
  drink,
  alt,
  size = "stage",
  className = "",
}: ProteinDrinkVisualProps) {
  if (drink.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={drink.image}
        alt={alt}
        loading={size === "stage" ? "eager" : "lazy"}
        decoding="async"
        className={`object-contain select-none pointer-events-none ${className}`}
      />
    );
  }

  return <TempGlassSvg id={drink.id} label={alt} size={size} className={className} />;
}

interface TempGlassSvgProps {
  id: ProteinDrink["id"];
  label: string;
  size: "stage" | "thumb";
  className?: string;
}

function TempGlassSvg({ id, label, size, className = "" }: TempGlassSvgProps) {
  const uid = useId().replace(/:/g, "");
  const isThumb = size === "thumb";

  const palettes = {
    latte: {
      topColor: "#D8A474",
      midColor: "#9D6136",
      bottomColor: "#63361B",
      swirlLight: "#F2DEC8",
      dripColor: "#AE6425",
      dripHighlight: "#D68A45",
      foamTop: "#FAF2E8",
      foamShade: "#DFC3A5",
      iceTint: "rgba(255, 240, 224, 0.42)",
      strawColor: "#3D2618",
      strawRim: "#7A5238",
      dustColor: "#753E19",
      inkColor: "#24130A",
    },
    matcha: {
      topColor: "#6A942B",
      midColor: "#466B1A",
      bottomColor: "#E8E2CF",
      swirlLight: "#F3EFE2",
      dripColor: "#3C5E15",
      dripHighlight: "#86B340",
      foamTop: "#7DA838",
      foamShade: "#466B1A",
      iceTint: "rgba(230, 248, 200, 0.46)",
      strawColor: "#1D3110",
      strawRim: "#4B7526",
      dustColor: "#29460B",
      inkColor: "#1A220F",
    },
    cocoa: {
      topColor: "#7A4230",
      midColor: "#4E2419",
      bottomColor: "#2D120B",
      swirlLight: "#985A45",
      dripColor: "#1C0905",
      dripHighlight: "#4A1E15",
      foamTop: "#6B3829",
      foamShade: "#3B1810",
      iceTint: "rgba(220, 185, 170, 0.35)",
      strawColor: "#24110B",
      strawRim: "#6E3A29",
      dustColor: "#1B0905",
      inkColor: "#190B07",
    },
  };

  const p = palettes[id];

  return (
    <svg
      viewBox="0 0 340 480"
      role="img"
      aria-label={label}
      className={`overflow-visible select-none pointer-events-none ${className}`}
    >
      <defs>
        {/* Main glass interior clip (slightly tapered fluted tumbler) */}
        <clipPath id={`glass-clip-${uid}`}>
          <path d="M58 106 L282 106 L252 440 C250 455 232 464 170 464 C108 464 90 455 88 440 Z" />
        </clipPath>

        {/* Liquid depth gradient */}
        <linearGradient id={`liq-grad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={p.topColor} />
          <stop offset="52%" stopColor={p.midColor} />
          <stop offset="100%" stopColor={p.bottomColor} />
        </linearGradient>

        {/* Outer glass cylinder lighting */}
        <linearGradient id={`glass-sheen-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.48" />
          <stop offset="10%" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="32%" stopColor="#FFFFFF" stopOpacity="0.02" />
          <stop offset="76%" stopColor="#000000" stopOpacity="0.06" />
          <stop offset="92%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.4" />
        </linearGradient>

        {/* Cream foam / matcha froth gradient */}
        <radialGradient id={`foam-grad-${uid}`} cx="45%" cy="35%" r="65%">
          <stop offset="0%" stopColor={p.foamTop} />
          <stop offset="100%" stopColor={p.foamShade} />
        </radialGradient>

        {/* Ice cube glass facet */}
        <linearGradient id={`ice-grad-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.72" />
          <stop offset="45%" stopColor={p.iceTint} />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.18" />
        </linearGradient>

        {/* Straw sheen */}
        <linearGradient id={`straw-grad-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={p.strawRim} />
          <stop offset="40%" stopColor={p.strawColor} />
          <stop offset="100%" stopColor="#0F0805" />
        </linearGradient>
      </defs>

      {/* Reusable eco straw angled smoothly behind top garnish & dipping into cup */}
      <g transform="translate(208, 12) rotate(11)">
        <rect
          x="0"
          y="0"
          width="13"
          height="135"
          rx="6.5"
          fill={`url(#straw-grad-${uid})`}
        />
        <rect x="2.5" y="4" width="2.2" height="120" rx="1" fill="#FFFFFF" opacity="0.28" />
      </g>

      {/* Back glass rim */}
      <ellipse
        cx="170"
        cy="106"
        rx="112"
        ry="18"
        fill="#FFFFFF"
        fillOpacity="0.08"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="2"
      />

      {/* LIQUID & ICE CONTENTS INSIDE GLASS */}
      <g clipPath={`url(#glass-clip-${uid})`}>
        {/* Base liquid */}
        <rect x="52" y="100" width="236" height="370" fill={`url(#liq-grad-${uid})`} />

        {/* Milk / Cream Marbling Swirls */}
        {id === "matcha" ? (
          <>
            <path
              d="M68 250 C110 218, 130 315, 178 278 C222 246, 240 310, 275 282 L270 465 L72 465 Z"
              fill={p.swirlLight}
              opacity="0.82"
            />
            <path
              d="M90 310 C138 292, 148 360, 198 335 C235 316, 245 365, 268 355 L260 465 L85 465 Z"
              fill="#628C24"
              opacity="0.34"
            />
            <path
              d="M115 380 C150 355, 185 420, 232 390 C250 380, 260 420, 255 465 L100 465 Z"
              fill="#F8F5EB"
              opacity="0.58"
            />
          </>
        ) : (
          <>
            <path
              d="M66 225 C120 198, 145 270, 200 242 C242 222, 256 264, 278 252 L272 465 L72 465 Z"
              fill={p.swirlLight}
              opacity={id === "latte" ? "0.32" : "0.24"}
            />
            <path
              d="M84 315 C140 296, 175 352, 246 318 L266 465 L80 465 Z"
              fill={p.bottomColor}
              opacity="0.42"
            />
          </>
        )}

        {/* Ice Cubes visible under top surface */}
        <g opacity="0.88">
          <rect
            x="84"
            y="112"
            width="56"
            height="52"
            rx="11"
            transform="rotate(-14 112 138)"
            fill={`url(#ice-grad-${uid})`}
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <rect
            x="140"
            y="108"
            width="60"
            height="54"
            rx="12"
            transform="rotate(9 170 135)"
            fill={`url(#ice-grad-${uid})`}
            stroke="#FFFFFF"
            strokeOpacity="0.5"
            strokeWidth="1.5"
          />
          <rect
            x="198"
            y="114"
            width="54"
            height="50"
            rx="10"
            transform="rotate(20 225 139)"
            fill={`url(#ice-grad-${uid})`}
            stroke="#FFFFFF"
            strokeOpacity="0.42"
            strokeWidth="1.5"
          />
          <rect
            x="110"
            y="148"
            width="50"
            height="48"
            rx="10"
            transform="rotate(16 135 172)"
            fill={`url(#ice-grad-${uid})`}
            stroke="#FFFFFF"
            strokeOpacity="0.32"
            strokeWidth="1.2"
          />
          <rect
            x="176"
            y="150"
            width="52"
            height="46"
            rx="10"
            transform="rotate(-11 202 173)"
            fill={`url(#ice-grad-${uid})`}
            stroke="#FFFFFF"
            strokeOpacity="0.3"
            strokeWidth="1.2"
          />
        </g>

        {/* Rich Caramel / Chocolate Drips down inside glass */}
        {(id === "latte" || id === "cocoa") && (
          <g>
            <path
              d="M58 112 Q82 142 92 178 Q98 196 108 172 Q118 140 132 152 Q144 166 150 202 Q156 226 168 192 Q180 156 196 168 Q210 182 216 218 Q222 238 232 198 Q242 154 256 168 Q268 182 278 158 L282 106 L58 106 Z"
              fill={p.dripColor}
              opacity="0.92"
            />
            <path
              d="M95 162 Q100 184 105 165 M152 184 Q157 212 162 188 M218 196 Q222 222 227 195"
              stroke={p.dripHighlight}
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
              opacity="0.7"
            />
          </g>
        )}

        {/* Matcha green rim cascade for matcha */}
        {id === "matcha" && (
          <path
            d="M58 108 L282 108 L276 218 C240 245, 212 200, 178 235 C140 272, 108 212, 65 248 Z"
            fill="#486E1A"
            opacity="0.58"
          />
        )}

        {/* Vertical fluted glass ridges (matching poster's fluted cafe tumbler!) */}
        {!isThumb && (
          <g opacity="0.22">
            <path d="M84 185 L103 450" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M114 185 L125 456" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <path d="M142 185 L147 458" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M170 185 L170 459" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M198 185 L193 458" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M226 185 L215 456" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <path d="M256 185 L237 450" stroke="#000000" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
          </g>
        )}

        {/* Bottom thick crystal glass base */}
        <path
          d="M84 428 Q170 446 256 428 L252 464 L88 464 Z"
          fill="#FFFFFF"
          opacity="0.16"
        />

        {/* Glass sheen overlay */}
        <rect x="56" y="106" width="228" height="358" fill={`url(#glass-sheen-${uid})`} />

        {/* Subtle condensation droplets on stage view */}
        {!isThumb && (
          <g fill="#FFFFFF" opacity="0.45">
            <circle cx="96" cy="242" r="2.2" />
            <circle cx="102" cy="264" r="1.4" />
            <circle cx="240" cy="248" r="2" />
            <circle cx="232" cy="282" r="1.5" />
            <circle cx="118" cy="378" r="2.1" />
            <circle cx="218" cy="364" r="1.7" />
          </g>
        )}
      </g>

      {/* Top Foam / Crowned Ice Mound above rim */}
      {id === "latte" ? (
        <g>
          <path
            d="M66 108 C72 80, 108 66, 146 72 C164 56, 198 58, 214 74 C248 68, 274 84, 274 108 C240 122, 102 122, 66 108 Z"
            fill={`url(#foam-grad-${uid})`}
          />
          <path
            d="M110 84 Q146 70 185 88 Q210 98 238 82"
            stroke={p.dripColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
            opacity="0.72"
          />
          {/* Cocoa/cinnamon dusting */}
          <g fill={p.dustColor} opacity="0.7">
            <circle cx="132" cy="76" r="1.6" />
            <circle cx="152" cy="70" r="1.3" />
            <circle cx="174" cy="74" r="1.8" />
            <circle cx="192" cy="80" r="1.4" />
            <circle cx="164" cy="84" r="1.5" />
          </g>
        </g>
      ) : (
        <g>
          {/* Chilled ice crown peeking softly above glass rim */}
          <polygon
            points="92,106 118,80 156,88 138,112"
            fill={`url(#ice-grad-${uid})`}
            stroke="#FFFFFF"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
          <polygon
            points="146,96 176,74 214,88 190,112"
            fill={`url(#ice-grad-${uid})`}
            stroke="#FFFFFF"
            strokeOpacity="0.6"
            strokeWidth="1.4"
          />
          <polygon
            points="196,102 224,80 254,96 232,114"
            fill={`url(#ice-grad-${uid})`}
            stroke="#FFFFFF"
            strokeOpacity="0.5"
            strokeWidth="1.4"
          />
          {/* Matcha / Cocoa dusting speckles */}
          <g fill={p.dustColor} opacity="0.78">
            <circle cx="144" cy="86" r="1.7" />
            <circle cx="166" cy="80" r="1.4" />
            <circle cx="188" cy="84" r="1.9" />
            <circle cx="210" cy="90" r="1.5" />
            <circle cx="174" cy="94" r="1.6" />
          </g>
        </g>
      )}

      {/* Front crystal glass outline + left vertical specular reflection */}
      <path
        d="M58 106 L282 106 L252 440 C250 455 232 464 170 464 C108 464 90 455 88 440 Z"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.44"
        strokeWidth="2.4"
      />
      <path
        d="M68 122 L92 436"
        stroke="#FFFFFF"
        strokeOpacity="0.48"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Front glass lip */}
      <path
        d="M58 106 C100 124, 240 124, 282 106"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.68"
        strokeWidth="2.5"
      />

      {/* COFFEEHOLIC PATTAYA SIGNATURE GLASS PRINT */}
      <g transform="translate(170, 294)">
        {/* Tiny espresso bean motif right above brand name */}
        <g transform="translate(0, -24) rotate(-22)">
          <ellipse cx="0" cy="0" rx="8.5" ry="12" fill={p.inkColor} opacity="0.88" />
          <path
            d="M0 -10 Q3.2 0 0 10"
            stroke="#FFF4E3"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
            opacity="0.7"
          />
        </g>
        <text
          x="0"
          y="6"
          textAnchor="middle"
          fill={p.inkColor}
          opacity="0.92"
          fontFamily="var(--font-serif), Georgia, serif"
          fontStyle="italic"
          fontWeight="700"
          fontSize={isThumb ? "24" : "27"}
          letterSpacing="-0.5"
        >
          Coffeeholic
        </text>
        <text
          x="0"
          y="27"
          textAnchor="middle"
          fill={p.inkColor}
          opacity="0.82"
          fontFamily="var(--font-serif), Georgia, serif"
          fontStyle="italic"
          fontWeight="600"
          fontSize="14.5"
          letterSpacing="0.8"
        >
          Pattaya
        </text>
      </g>
    </svg>
  );
}

interface ParticleConfig {
  id: string;
  x: string;
  y: string;
  scale: number;
  rotate: number;
  blur: number;
  opacity: number;
  duration: number;
  delay: number;
  variant: 0 | 1;
}

const PARTICLE_LAYOUTS: Record<DrinkParticleKind, ParticleConfig[]> = {
  beans: [
    { id: "b1", x: "8%", y: "18%", scale: 0.9, rotate: -25, blur: 1, opacity: 0.78, duration: 7.2, delay: 0.1, variant: 0 },
    { id: "b2", x: "18%", y: "74%", scale: 1.05, rotate: 42, blur: 0, opacity: 0.85, duration: 8.4, delay: 0.4, variant: 0 },
    { id: "b3", x: "29%", y: "26%", scale: 0.65, rotate: 15, blur: 2.2, opacity: 0.52, duration: 9.0, delay: 0.8, variant: 1 },
    { id: "b4", x: "33%", y: "82%", scale: 0.75, rotate: -48, blur: 1.5, opacity: 0.62, duration: 6.8, delay: 0.2, variant: 1 },
    { id: "b5", x: "64%", y: "20%", scale: 0.85, rotate: 28, blur: 0.5, opacity: 0.76, duration: 7.8, delay: 0.5, variant: 0 },
    { id: "b6", x: "72%", y: "66%", scale: 1.1, rotate: -18, blur: 0, opacity: 0.88, duration: 8.2, delay: 0.3, variant: 0 },
    { id: "b7", x: "86%", y: "28%", scale: 0.72, rotate: 64, blur: 2, opacity: 0.58, duration: 9.4, delay: 0.9, variant: 1 },
    { id: "b8", x: "91%", y: "72%", scale: 0.92, rotate: -34, blur: 1.2, opacity: 0.7, duration: 7.5, delay: 0.6, variant: 0 },
    { id: "b9", x: "23%", y: "48%", scale: 0.58, rotate: 8, blur: 2.5, opacity: 0.48, duration: 10.0, delay: 0.7, variant: 1 },
    { id: "b10", x: "78%", y: "44%", scale: 0.68, rotate: -52, blur: 1.8, opacity: 0.56, duration: 8.6, delay: 0.2, variant: 1 },
    { id: "b11", x: "4%", y: "54%", scale: 0.8, rotate: 20, blur: 1.4, opacity: 0.65, duration: 8.9, delay: 1.0, variant: 0 },
    { id: "b12", x: "60%", y: "84%", scale: 0.76, rotate: -12, blur: 1.6, opacity: 0.6, duration: 7.9, delay: 0.4, variant: 1 },
  ],
  leaves: [
    { id: "l1", x: "7%", y: "20%", scale: 1.0, rotate: -32, blur: 0.8, opacity: 0.82, duration: 7.6, delay: 0.1, variant: 0 },
    { id: "l2", x: "20%", y: "76%", scale: 0.92, rotate: 24, blur: 0, opacity: 0.86, duration: 8.8, delay: 0.5, variant: 1 },
    { id: "l3", x: "30%", y: "24%", scale: 0.66, rotate: 48, blur: 2.2, opacity: 0.55, duration: 9.2, delay: 0.8, variant: 0 },
    { id: "l4", x: "35%", y: "80%", scale: 0.8, rotate: -18, blur: 1.2, opacity: 0.68, duration: 7.4, delay: 0.3, variant: 1 },
    { id: "l5", x: "63%", y: "19%", scale: 1.05, rotate: 16, blur: 0, opacity: 0.85, duration: 8.0, delay: 0.4, variant: 0 },
    { id: "l6", x: "70%", y: "64%", scale: 0.88, rotate: -40, blur: 0.6, opacity: 0.8, duration: 7.8, delay: 0.2, variant: 1 },
    { id: "l7", x: "86%", y: "26%", scale: 0.74, rotate: 58, blur: 2, opacity: 0.58, duration: 9.6, delay: 0.9, variant: 0 },
    { id: "l8", x: "90%", y: "70%", scale: 0.95, rotate: -26, blur: 1, opacity: 0.74, duration: 8.1, delay: 0.6, variant: 0 },
    { id: "l9", x: "25%", y: "46%", scale: 0.6, rotate: 34, blur: 2.4, opacity: 0.5, duration: 10.2, delay: 0.7, variant: 1 },
    { id: "l10", x: "77%", y: "42%", scale: 0.7, rotate: -62, blur: 1.8, opacity: 0.58, duration: 8.7, delay: 0.1, variant: 1 },
    { id: "l11", x: "5%", y: "56%", scale: 0.82, rotate: 14, blur: 1.4, opacity: 0.66, duration: 9.1, delay: 1.0, variant: 0 },
    { id: "l12", x: "61%", y: "82%", scale: 0.78, rotate: 28, blur: 1.6, opacity: 0.62, duration: 8.3, delay: 0.4, variant: 1 },
  ],
  cocoa: [
    { id: "c1", x: "8%", y: "22%", scale: 0.94, rotate: -20, blur: 1, opacity: 0.8, duration: 7.5, delay: 0.1, variant: 0 },
    { id: "c2", x: "19%", y: "74%", scale: 1.08, rotate: 36, blur: 0, opacity: 0.88, duration: 8.5, delay: 0.4, variant: 1 },
    { id: "c3", x: "28%", y: "26%", scale: 0.68, rotate: 18, blur: 2.2, opacity: 0.54, duration: 9.1, delay: 0.7, variant: 0 },
    { id: "c4", x: "34%", y: "80%", scale: 0.78, rotate: -44, blur: 1.4, opacity: 0.66, duration: 7.2, delay: 0.3, variant: 1 },
    { id: "c5", x: "65%", y: "21%", scale: 0.9, rotate: 24, blur: 0.5, opacity: 0.8, duration: 8.1, delay: 0.5, variant: 0 },
    { id: "c6", x: "71%", y: "66%", scale: 1.04, rotate: -22, blur: 0, opacity: 0.86, duration: 8.0, delay: 0.2, variant: 1 },
    { id: "c7", x: "87%", y: "29%", scale: 0.7, rotate: 52, blur: 2, opacity: 0.56, duration: 9.5, delay: 0.8, variant: 0 },
    { id: "c8", x: "90%", y: "73%", scale: 0.92, rotate: -30, blur: 1.1, opacity: 0.74, duration: 7.9, delay: 0.6, variant: 1 },
    { id: "c9", x: "24%", y: "50%", scale: 0.62, rotate: 12, blur: 2.4, opacity: 0.5, duration: 9.8, delay: 0.9, variant: 1 },
    { id: "c10", x: "79%", y: "45%", scale: 0.72, rotate: -48, blur: 1.8, opacity: 0.58, duration: 8.6, delay: 0.2, variant: 0 },
    { id: "c11", x: "6%", y: "54%", scale: 0.84, rotate: 26, blur: 1.3, opacity: 0.66, duration: 8.8, delay: 1.1, variant: 0 },
    { id: "c12", x: "59%", y: "83%", scale: 0.75, rotate: -14, blur: 1.5, opacity: 0.62, duration: 7.7, delay: 0.4, variant: 1 },
  ],
};

const GLOW_DOTS = [
  { id: "d1", x: "14%", y: "34%", size: 4, dur: 6.2, delay: 0.2 },
  { id: "d2", x: "27%", y: "64%", size: 3, dur: 7.4, delay: 1.1 },
  { id: "d3", x: "42%", y: "18%", size: 5, dur: 5.8, delay: 0.5 },
  { id: "d4", x: "58%", y: "24%", size: 3.5, dur: 6.8, delay: 1.6 },
  { id: "d5", x: "72%", y: "36%", size: 4.5, dur: 7.2, delay: 0.8 },
  { id: "d6", x: "84%", y: "56%", size: 3, dur: 6.0, delay: 0.4 },
  { id: "d7", x: "38%", y: "76%", size: 4, dur: 7.8, delay: 1.3 },
  { id: "d8", x: "66%", y: "78%", size: 3.5, dur: 6.5, delay: 0.9 },
];

function ParticleSvg({ kind, variant }: { kind: DrinkParticleKind; variant: 0 | 1 }) {
  if (kind === "beans") {
    if (variant === 1) {
      // Glossy warm caramel drop
      return (
        <svg width="26" height="30" viewBox="0 0 26 30" aria-hidden="true">
          <path
            d="M13 2 C19 10, 23 16, 23 21 C23 26, 18.5 29, 13 29 C7.5 29, 3 26, 3 21 C3 16, 7 10, 13 2 Z"
            fill="#C98A4B"
          />
          <ellipse cx="9.5" cy="19" rx="2.2" ry="4" fill="#F2D9B0" opacity="0.65" />
        </svg>
      );
    }
    // Roasted coffee bean
    return (
      <svg width="30" height="36" viewBox="0 0 30 36" aria-hidden="true">
        <ellipse cx="15" cy="18" rx="11" ry="15" fill="#4E2A16" stroke="#8A5330" strokeWidth="1" />
        <path
          d="M15 4 C18 12, 12 24, 15 32"
          stroke="#1D0E06"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
        <ellipse cx="10" cy="12" rx="2.4" ry="5" fill="#C98A4B" opacity="0.32" />
      </svg>
    );
  }

  if (kind === "leaves") {
    // Ceremonial matcha / tea leaves
    return (
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <path
          d={
            variant === 0
              ? "M5 27 C6 13, 15 5, 29 5 C28 19, 20 28, 5 27 Z"
              : "M8 29 C5 17, 11 7, 24 4 C26 16, 21 26, 8 29 Z"
          }
          fill={variant === 0 ? "#6C9D2C" : "#96BF46"}
        />
        <path
          d="M6 26 Q16 16 27 6"
          stroke="#E6EE5A"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.6"
        />
      </svg>
    );
  }

  // Cocoa beans and chocolate shards
  if (variant === 1) {
    return (
      <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
        <polygon points="4,8 22,3 25,21 9,25" fill="#3D1B12" stroke="#9B5B44" strokeWidth="1" />
        <polygon points="4,8 22,3 14,13" fill="#6F3727" opacity="0.55" />
      </svg>
    );
  }
  return (
    <svg width="28" height="34" viewBox="0 0 28 34" aria-hidden="true">
      <ellipse cx="14" cy="17" rx="10" ry="14" fill="#54261B" stroke="#A6654D" strokeWidth="1" />
      <path d="M14 4 L14 30 M8 11 L20 11 M7 22 L21 22" stroke="#220D08" strokeWidth="1.4" opacity="0.7" />
    </svg>
  );
}

interface DrinkParticlesLayerProps {
  kind: DrinkParticleKind;
  accent: string;
  reducedMotion: boolean;
  isPaused: boolean;
}

export function DrinkParticlesLayer({
  kind,
  accent,
  reducedMotion,
  isPaused,
}: DrinkParticlesLayerProps) {
  const items = PARTICLE_LAYOUTS[kind];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-[6]" aria-hidden="true">
      {/* Tiny glowing bokeh dust specks */}
      {GLOW_DOTS.map((dot) => (
        <motion.span
          key={dot.id}
          animate={
            reducedMotion || isPaused
              ? { opacity: 0.45 }
              : {
                  y: [0, -14, 0],
                  opacity: [0.25, 0.72, 0.25],
                  scale: [0.9, 1.18, 0.9],
                }
          }
          transition={{
            duration: dot.dur,
            delay: dot.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            left: dot.x,
            top: dot.y,
            width: dot.size,
            height: dot.size,
            backgroundColor: accent,
            boxShadow: `0 0 12px ${accent}`,
          }}
          className="absolute rounded-full"
        />
      ))}

      {/* Flavor-specific floating organic SVG particles */}
      {items.map((item) => (
        <div
          key={item.id}
          style={{
            left: item.x,
            top: item.y,
            opacity: item.blur > 0 ? Math.max(0.32, item.opacity * 0.72) : item.opacity,
          }}
          className="absolute"
        >
          <motion.div
            animate={
              reducedMotion || isPaused
                ? { rotate: item.rotate }
                : {
                    y: [0, -14, 4, 0],
                    x: [0, 6, -4, 0],
                    rotate: [item.rotate - 8, item.rotate + 10, item.rotate - 8],
                  }
            }
            transition={{
              duration: item.duration,
              delay: item.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{ transform: `scale(${item.scale})` }}
          >
            <ParticleSvg kind={kind} variant={item.variant} />
          </motion.div>
        </div>
      ))}
    </div>
  );
}
