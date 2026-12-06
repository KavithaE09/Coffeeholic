"use client";

interface HeroCoffeeBeansProps {
  isPaused?: boolean;
  reducedMotion?: boolean;
}

function CoffeeBeanSvg({ idSuffix }: { idSuffix: string }) {
  return (
    <svg
      viewBox="0 0 64 46"
      fill="none"
      className="w-full h-full drop-shadow-[0_12px_16px_rgba(12,6,2,0.55)]"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`beanBody-${idSuffix}`} cx="35%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#9A5C35" />
          <stop offset="45%" stopColor="#5A321B" />
          <stop offset="85%" stopColor="#2D160B" />
          <stop offset="100%" stopColor="#1B0C05" />
        </radialGradient>
        <linearGradient id={`beanSheen-${idSuffix}`} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#E3A86B" stopOpacity="0.48" />
          <stop offset="45%" stopColor="#C98A4B" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#1E120B" stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Main 3D rounded bean hull */}
      <ellipse
        cx="32"
        cy="23"
        rx="28"
        ry="19"
        fill={`url(#beanBody-${idSuffix})`}
        stroke="#221108"
        strokeWidth="0.8"
      />
      {/* Specular roast highlight */}
      <ellipse
        cx="29"
        cy="17"
        rx="21"
        ry="10"
        fill={`url(#beanSheen-${idSuffix})`}
      />
      {/* Deep organic center crease */}
      <path
        d="M6 24 C18 19, 28 28, 36 23 C44 18, 52 25, 58 22"
        stroke="#150904"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Subtle rim glow along crease edge */}
      <path
        d="M8 22.5 C19 18, 28 26.5, 36 21.5 C44 17, 51 23.5, 57 20.8"
        stroke="#C98A4B"
        strokeOpacity="0.38"
        strokeWidth="1"
        strokeLinecap="round"
      />
    </svg>
  );
}

const FLOATING_BEANS = [
  // Subtle mobile-safe beans above mobile video + desktop bottom-left cluster
  { id: "b1", pos: "hidden lg:block bottom-[15%] left-[6%]", size: "w-9 h-7", rot: "-24deg", blur: "", drift: "bean-drift-a", delay: "0s" },
  { id: "b2", pos: "hidden lg:block bottom-[7%] left-[13%]", size: "w-7 h-5", rot: "38deg", blur: "blur-[1px] opacity-85", drift: "bean-drift-b", delay: "1.2s" },
  { id: "b3", pos: "hidden lg:block bottom-[11%] left-[31%]", size: "w-10 h-8", rot: "16deg", blur: "", drift: "bean-drift-a", delay: "0.7s" },
  { id: "b4", pos: "hidden lg:block bottom-[20%] left-[41%]", size: "w-6 h-5", rot: "-42deg", blur: "blur-[1.5px] opacity-80", drift: "bean-drift-b", delay: "2.1s" },
  // Mobile-only side beans in upper text margin so mobile video & avatars remain crisp & unobstructed
  { id: "m1", pos: "lg:hidden top-[25%] right-[5%]", size: "w-7 h-5", rot: "32deg", blur: "", drift: "bean-drift-a", delay: "0.4s" },
  { id: "m2", pos: "lg:hidden top-[27%] left-[4%]", size: "w-6 h-5", rot: "-28deg", blur: "blur-[0.8px] opacity-85", drift: "bean-drift-b", delay: "1.3s" },
  // Partly crossing / bridging left-to-arch boundary on desktop
  { id: "b5", pos: "hidden lg:block top-[21%] right-[calc(40px+min(49vw,780px)-14px)]", size: "w-9 h-7", rot: "28deg", blur: "", drift: "bean-drift-a", delay: "0.4s" },
  { id: "b6", pos: "hidden lg:block top-[42%] right-[calc(40px+min(49vw,780px)-10px)]", size: "w-7 h-5", rot: "-32deg", blur: "blur-[1px] opacity-85", drift: "bean-drift-b", delay: "1.6s" },
  { id: "b7", pos: "hidden lg:block bottom-[15%] right-[calc(40px+min(49vw,780px)-18px)]", size: "w-11 h-8", rot: "-18deg", blur: "", drift: "bean-drift-a", delay: "0.9s" },
];

export default function HeroCoffeeBeans({ isPaused = false, reducedMotion = false }: HeroCoffeeBeansProps) {
  const pausedClass = isPaused || reducedMotion ? "anim-paused" : "";

  return (
    <div
      className="absolute inset-0 pointer-events-none select-none z-[15]"
      aria-hidden="true"
    >
      {FLOATING_BEANS.map((bean) => (
        <div
          key={bean.id}
          className={`absolute ${bean.pos} ${bean.size} ${bean.blur}`}
        >
          <div style={{ transform: `rotate(${bean.rot})` }} className="w-full h-full">
            <div
              className={`w-full h-full ${reducedMotion ? "" : bean.drift} ${pausedClass}`}
              style={{ animationDelay: bean.delay }}
            >
              <CoffeeBeanSvg idSuffix={bean.id} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}