import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import BrandTicker from "@/components/common/BrandTicker";

const ProteinDrinksShowcase = dynamic(
  () => import("@/components/sections/ProteinDrinksShowcase")
);
const BrandStory = dynamic(() => import("@/components/sections/BrandStory"));
const Collection = dynamic(() => import("@/components/sections/Collection"));
const AtelierExperience = dynamic(
  () => import("@/components/sections/AtelierExperience")
);
const CinematicReel = dynamic(() => import("@/components/sections/CinematicReel"));
const CuratedGallery = dynamic(() => import("@/components/sections/CuratedGallery"));
const LocationsAndContact = dynamic(
  () => import("@/components/sections/LocationsAndContact")
);
const Footer = dynamic(() => import("@/components/layout/Footer"));
const MobileQuickActions = dynamic(
  () => import("@/components/common/MobileQuickActions")
);

export default function Home() {
  return (
    <main className="relative bg-coffee-page min-h-screen text-[#FFF4E3] overflow-x-clip">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Kinetic Brand Marquee */}
      <BrandTicker />

      {/* New Launch - Protein Drinks Showcase */}
      <ProteinDrinksShowcase />

      {/* Brand Story & Philosophy */}
      <BrandStory />

      {/* Product Collection & Tasting Flights */}
      <Collection />

      {/* Day vs Night Cafe Experience */}
      <AtelierExperience />

      {/* Cinematic 3D & Slow-Motion Coffee Reel */}
      <CinematicReel />

      {/* Visual Archive Gallery */}
      <CuratedGallery />

      {/* Pattaya Locations and Interactive Contact */}
      <LocationsAndContact />

      {/* Luxury Footer */}
      <Footer />

      {/* Mobile Sticky Action Bar (View Menu & Directions below Hero) */}
      <MobileQuickActions />
    </main>
  );
}
