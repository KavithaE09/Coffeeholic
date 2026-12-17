export type DrinkParticleKind = "beans" | "leaves" | "cocoa";

export interface ProteinDrink {
  id: "latte" | "matcha" | "cocoa";
  name: string;
  watermark: string;
  tagline: string;
  desc: string;
  bg: string;
  accent: string;
  particles: DrinkParticleKind;
  /**
   * One-line PNG swap: once transparent cutout PNGs exist at
   * /public/drinks/latte.png, /public/drinks/matcha.png, /public/drinks/cocoa.png,
   * uncomment the matching image path below.
   */
  image?: string;
}

export const PROTEIN_DRINKS: ProteinDrink[] = [
  {
    id: "latte",
    name: "Protein Latte",
    watermark: "Protein Latte",
    tagline: "Creamy. Caramel. Charged.",
    desc: "Smooth espresso-style latte with a protein boost and a caramel drizzle.",
    bg: "radial-gradient(ellipse at 50% 70%, #6B4226 0%, #3A2416 45%, #1E120B 100%)",
    accent: "#F2D9B0",
    particles: "beans",
    // image: "/drinks/latte.png",
  },
  {
    id: "matcha",
    name: "Protein Matcha",
    watermark: "Protein Matcha",
    tagline: "Slow whisked, served cold.",
    desc: "Ceremonial-style matcha layered over cold milk with a clean protein lift.",
    bg: "radial-gradient(ellipse at 50% 70%, #3F5A1E 0%, #1E2A12 45%, #0F160A 100%)",
    accent: "#E6EE5A",
    particles: "leaves",
    // image: "/drinks/matcha.png",
  },
  {
    id: "cocoa",
    name: "Protein Cocoa",
    watermark: "Protein Cocoa",
    tagline: "Rich. Dark. Refreshing.",
    desc: "Deep chocolate over ice with a protein boost, finished with chocolate drips.",
    bg: "radial-gradient(ellipse at 50% 70%, #5A2E22 0%, #2B1710 45%, #150A07 100%)",
    accent: "#E3A27F",
    particles: "cocoa",
    // image: "/drinks/cocoa.png",
  },
];

export const PROTEIN_BENEFIT_CHIPS = [
  {
    id: "high-protein",
    icon: "dumbbell" as const,
    labelKey: "protein.chip_protein",
    fallback: "High Protein",
  },
  {
    id: "good-health",
    icon: "heart" as const,
    labelKey: "protein.chip_health",
    fallback: "Good for Your Health",
  },
  {
    id: "delicious-refreshing",
    icon: "smile" as const,
    labelKey: "protein.chip_taste",
    fallback: "Delicious & Refreshing",
  },
];
