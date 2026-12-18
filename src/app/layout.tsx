import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/common/LenisProvider";
import CustomCursor from "@/components/common/CustomCursor";
import { LanguageProvider } from "@/context/LanguageContext";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://coffeeholicpattaya.com"),
  alternates: {
    canonical: "/",
  },
  title: "CoffeeHOLIC Pattaya | Specialty Coffee, Cafe & Bar in Jomtien",
  description:
    "Discover CoffeeHOLIC Pattaya in Jomtien. Enjoy specialty coffee, matcha, fresh citrus drinks, signature beverages and a relaxing cafe experience.",
  keywords: [
    "Specialty coffee in Pattaya",
    "CoffeeHOLIC Pattaya",
    "Best coffee shop Pattaya",
    "Luxury café in Pattaya Thailand",
    "Best coffee experience in Thailand",
    "CoffeeHOLIC Cafe and Bar",
    "Jomtien specialty coffee",
    "Pattaya coffee lounge and bar",
  ],
  authors: [{ name: "CoffeeHOLIC Cafe & Bar" }],
  creator: "CoffeeHOLIC",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://coffeeholicpattaya.com",
    siteName: "CoffeeHOLIC – Cafe & Bar",
    title: "CoffeeHOLIC Pattaya | Specialty Coffee, Cafe & Bar in Jomtien",
    description:
      "Discover CoffeeHOLIC Pattaya in Jomtien. Enjoy specialty coffee, matcha, fresh citrus drinks, signature beverages and a relaxing cafe experience.",
    images: [
      {
        url: "/assets/logo/coffeeholic-neon.jpg",
        width: 1200,
        height: 630,
        alt: "CoffeeHOLIC – Cafe & Bar Pattaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CoffeeHOLIC Pattaya | Specialty Coffee, Cafe & Bar in Jomtien",
    description:
      "Discover CoffeeHOLIC Pattaya in Jomtien. Specialty coffee, matcha, protein drinks and evening lounge.",
    images: ["/assets/logo/coffeeholic-neon.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Rich JSON-LD LocalBusiness & CafeOrCoffeeShop Schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": "https://coffeeholicpattaya.com/#cafe",
    name: "CoffeeHOLIC – Cafe & Bar",
    url: "https://coffeeholicpattaya.com",
    image: "https://coffeeholicpattaya.com/assets/logo/coffeeholic-neon.jpg",
    priceRange: "$$",
    servesCuisine: "Specialty Coffee, Matcha, Protein Drinks, Coffee Mixology, Artisanal Pastries",
    address: {
      "@type": "PostalAddress",
      streetAddress: "353/109 Moo 12, Nong Prue, Bang Lamung District",
      addressLocality: "Jomtien, Pattaya",
      addressRegion: "Chon Buri",
      postalCode: "20150",
      addressCountry: "TH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 12.8986,
      longitude: 100.8752,
    },
    hasMap: "https://share.google/wxRofuOiH8JTqgQco",
    telephone: "+66-90-253-6659",
    email: "coffeeholic.pattaya@gmail.com",
    sameAs: ["https://instagram.com/coffeeholic.pattaya"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#2B1B12] text-[#FFF4E3] font-sans selection:bg-[#C98A4B] selection:text-[#1E120B]">
        <LanguageProvider>
          <LenisProvider>
            <CustomCursor />
            {children}
          </LenisProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
