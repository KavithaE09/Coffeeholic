"use client";

import { motion } from "framer-motion";
import { locationsData } from "@/data/locationsData";
import { MapPin, Clock, Phone, Mail, ExternalLink } from "lucide-react";
import { InstagramIcon } from "@/components/common/BrandIcons";
import { useLanguage } from "@/context/LanguageContext";
import CafeDoodlesBg from "@/components/common/CafeDoodlesBg";
import SectionWaveDivider from "@/components/common/SectionWaveDivider";

interface LocationsAndContactProps {
  onOpenReservation: () => void;
}

export default function LocationsAndContact({ onOpenReservation }: LocationsAndContactProps) {
  const { t } = useLanguage();
  const location = locationsData[0];

  return (
    <section data-theme="dark" className="relative theme-section overflow-hidden">
      <CafeDoodlesBg variant="locations" tone="dark" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative z-10">
        <span id="locations" data-nav-id="#locations" className="anchor-target" aria-hidden="true" />
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h2 className="font-serif text-3xl sm:text-5xl font-semibold tracking-tight theme-heading">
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
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C98A4B] to-transparent opacity-80" />

          {/* Left: Location Details & Contact */}
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
            <div>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#FFF4E3] mb-2 font-normal">
                {t("loc.name", location.name)}
              </h3>
              <p className="text-sm text-[#FFF4E3]/75 font-light italic mb-6">
                &ldquo;{t("loc.tagline", location.tagline)}&rdquo;
              </p>

              <div className="space-y-4 text-xs sm:text-sm text-[#FFF4E3]/80">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#FFC629] mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-[#FFF4E3]">{t("loc.district", location.district)}</p>
                    <p className="opacity-80 font-light">{t("loc.address_val", location.address)}</p>
                    <p className="opacity-80 font-light">{t("loc.city", location.city)}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#FFC629] mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-[#FFF4E3]">{t("loc.hours_label", "Operating Hours")}</p>
                    <p className="opacity-80 font-light">{t("loc.hours_val", location.hours)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#FFC629] shrink-0" />
                  <a
                    href={`tel:${location.phone.replace(/[^0-9+]/g, "")}`}
                    className="hover:text-[#E3A86B] transition-colors font-mono"
                  >
                    {location.phone}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#FFC629] shrink-0" />
                  <a
                    href={`mailto:${location.email}`}
                    className="hover:text-[#E3A86B] transition-colors font-mono"
                  >
                    {location.email}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <InstagramIcon className="w-4 h-4 text-[#FFC629] shrink-0" />
                  <a
                    href={`https://instagram.com/${location.instagram.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#E3A86B] transition-colors font-mono flex items-center gap-1.5"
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
                className="btn-caramel px-6 py-3 rounded-full font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2"
              >
                <MapPin className="w-3.5 h-3.5 text-white" />
                {t("loc.directions", "Open in Google Maps")}
              </a>
            </div>
          </div>

          {/* Right: Map & Photo */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Google Maps Embed */}
            <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-[#FFF4E3]/15 bg-[#1E120B]">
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

      {/* Smooth Wave Transition into Dark Espresso Footer */}
      <SectionWaveDivider fillColor="#1E120B" />
    </section>
  );
}
