"use client";

import { motion } from "framer-motion";
import { locationsData } from "@/data/locationsData";
import { MapPin, Clock, Phone, Mail, ExternalLink } from "lucide-react";
import { InstagramIcon } from "@/components/common/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import CafeDoodlesBg from "@/components/common/CafeDoodlesBg";

interface LocationsAndContactProps {
  onOpenReservation: () => void;
}

export default function LocationsAndContact({ onOpenReservation }: LocationsAndContactProps) {
  const { t } = useLanguage();
  const location = locationsData[0];

  return (
    <section id="locations" className="relative py-16 sm:py-24 bg-[#FBF3E7] bg-paper-grain text-[#2B1B12] overflow-hidden">
      <CafeDoodlesBg variant="locations" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <span className="inline-block text-[11px] font-mono uppercase tracking-[0.2em] text-[#B8743A] font-semibold mb-2">
            {t("loc.subheading", "Jomtien, Pattaya — Thailand")}
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight text-[#2B1B12]">
            {t("loc.title", "Visit Our Cafe.")}
          </h2>
        </motion.div>

        {/* Single Location Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pinterest-card rounded-[28px] p-6 sm:p-10 relative overflow-hidden"
        >
          {/* Top Amber Light Bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#8B5E33] to-transparent opacity-80" />

          {/* Left: Location Details & Contact */}
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
            <div>
              
              <h3 className="font-serif text-3xl sm:text-4xl text-[#2C1F18] mb-2 font-normal">
                {location.name}
              </h3>
              <p className="text-sm text-[#6D5345] font-light italic mb-6">
                &ldquo;{t("loc.tagline", location.tagline)}&rdquo;
              </p>

              <div className="space-y-4 text-xs sm:text-sm text-[#4A352B]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8B5E33] mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-[#2C1F18]">{t("loc.district", location.district)}</p>
                    <p className="opacity-80 font-light text-[#5A453A]">{location.address}</p>
                    <p className="opacity-80 font-light text-[#5A453A]">{t("loc.city", location.city)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#8B5E33] mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-[#2C1F18]">{t("loc.hours_label", "Operating Hours")}</p>
                    <p className="opacity-80 font-light text-[#5A453A]">{t("loc.hours_val", location.hours)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#8B5E33] shrink-0" />
                  <a
                    href={`tel:${location.phone.replace(/[^0-9+]/g, "")}`}
                    className="hover:text-[#8B5E33] transition-colors font-mono text-[#5A453A]"
                  >
                    {location.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#8B5E33] shrink-0" />
                  <a
                    href={`mailto:${location.email}`}
                    className="hover:text-[#8B5E33] transition-colors font-mono text-[#5A453A]"
                  >
                    {location.email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <InstagramIcon className="w-4 h-4 text-[#8B5E33] shrink-0" />
                  <a
                    href={`https://instagram.com/${location.instagram.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#8B5E33] transition-colors font-mono flex items-center gap-1.5 text-[#5A453A]"
                  >
                    {location.instagram}
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </a>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <a
                href={location.directGoogleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-[#B8743A] hover:bg-[#9B5D28] text-white font-semibold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <MapPin className="w-3.5 h-3.5 text-white" />
                {t("loc.directions", "Open in Google Maps")}
              </a>
              <button
                onClick={onOpenReservation}
                className="px-6 py-3 rounded-full border border-[#2B1B12]/25 hover:border-[#B8743A] text-[#2B1B12] hover:text-[#B8743A] font-medium text-xs uppercase tracking-widest transition-all cursor-pointer"
              >
                {t("nav.book_table", "Book a Table")}
              </button>
            </div>
          </div>

          {/* Right: Map & Photo */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Google Maps Embed */}
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#E2D5C8] bg-[#F7F2EC]">
              <iframe
                title="CoffeeHolic Pattaya Google Map"
                src={location.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
