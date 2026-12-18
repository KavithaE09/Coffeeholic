import type { Metadata } from "next";
import { Fraunces, DM_Sans } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/common/LenisProvider";
import CustomCursor from "@/components/common/CustomCursor";
import { LanguageProvider } from "@/context/LanguageContext";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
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
  title: "CoffeeHOLIC – Cafe & Bar | Luxury Specialty Coffee Cafe Pattaya",
  description:
    "An ultra-premium specialty coffee sanctuary and evening lounge in Pattaya, Thailand. Japanese-inspired slow drip, single-origin micro-lots, and specialty craft coffee beverages.",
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
    title: "CoffeeHOLIC – Cafe & Bar | Luxury Specialty Coffee Cafe & Bar",
    description:
      "A different kind of coffee ritual. Single-origin micro-lots by day, intimate coffee mixology by night in Pattaya.",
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
    title: "CoffeeHOLIC – Cafe & Bar | Luxury Coffee Cafe & Bar",
    description:
      "A different kind of coffee ritual in Pattaya, Thailand.",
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
    name: "CoffeeHOLIC – Cafe & Bar",
    image: "https://coffeeholicpattaya.com/assets/logo/coffeeholic-neon.jpg",
    priceRange: "$$$",
    servesCuisine: "Specialty Coffee, Coffee Mixology, Artisanal Pastries",
    address: {
      "@type": "PostalAddress",
      streetAddress: "353/109 ม.12 หนองปรือ, Bang Lamung District",
      addressLocality: "Pattaya",
      postalCode: "20150",
      addressCountry: "TH",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 12.8986,
      longitude: 100.8752,
    },
    telephone: "+66-90-253-6659",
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
        opens: "08:00",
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
