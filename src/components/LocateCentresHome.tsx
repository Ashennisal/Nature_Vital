"use client";

import React, { useState, useEffect } from "react";
import { MapPin, Clock, Phone, Calendar, MessageCircle, Navigation, Globe, Building2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import {
  ClientServices,
  ClinicLocationType,
  INITIAL_CLINIC_LOCATIONS,
  formatGoogleMapsEmbedUrl,
  formatGoogleMapsDirectionsUrl,
} from "@/lib/clientServices";

export default function LocateCentresHome() {
  const { openConsultationModal } = useCart();
  const [locations, setLocations] = useState<ClinicLocationType[]>(INITIAL_CLINIC_LOCATIONS);
  const [selectedLocationId, setSelectedLocationId] = useState<string>(
    INITIAL_CLINIC_LOCATIONS[0]?.id || "loc-1"
  );

  useEffect(() => {
    const loadLocs = () => {
      try {
        const locs = ClientServices.getLocations();
        if (locs && locs.length > 0) {
          setLocations(locs);
          setSelectedLocationId((current) => {
            if (!locs.some((l) => l.id === current)) {
              return locs[0].id;
            }
            return current;
          });
        }
      } catch {}
    };

    loadLocs();
    window.addEventListener("naturevital_data_updated", loadLocs);
    return () => window.removeEventListener("naturevital_data_updated", loadLocs);
  }, []);

  const activeLoc =
    locations.find((l) => l.id === selectedLocationId) || locations[0] || INITIAL_CLINIC_LOCATIONS[0];

  const fallbackAddressText = [activeLoc?.name, activeLoc?.building, activeLoc?.address, activeLoc?.town]
    .filter(Boolean)
    .join(" ");

  const mapUrl = formatGoogleMapsEmbedUrl(activeLoc?.mapEmbedUrl, fallbackAddressText);
  const directionsUrl = formatGoogleMapsDirectionsUrl(activeLoc?.mapDirectionsUrl, fallbackAddressText);

  const displayAddress = [activeLoc?.building, activeLoc?.address]
    .filter(Boolean)
    .join(", ");

  return (
    <section className="py-16 bg-[#f7faf8] border-y border-emerald-100/60">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="font-serif italic text-lg text-[#9ea85b] font-semibold block mb-1">
            Your Wellness Starts with the Right Choice
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0b3d1d] tracking-tight">
            Locate Our Centres
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
            Visit Nature Vital Centre in person for personalized consultations and natural treatments. Use our interactive clinic map to find your nearest centre or book an appointment.
          </p>

          {/* Branch Pill Switcher */}
          {locations.length > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              {locations.map((loc) => {
                const isActive = loc.id === activeLoc.id;
                return (
                  <button
                    key={loc.id}
                    onClick={() => setSelectedLocationId(loc.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? "bg-[#0b3d1d] text-white shadow-sm scale-105"
                        : "bg-white text-gray-700 hover:bg-emerald-50 border border-emerald-100/80"
                    }`}
                  >
                    <Building2 className={`w-3.5 h-3.5 ${isActive ? "text-amber-300" : "text-emerald-700"}`} />
                    <span>{loc.town}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Main Centre Box with Interactive Google Map */}
        <div className="max-w-6xl mx-auto bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-emerald-100 shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Column 1: Clinic Details */}
          <div className="lg:col-span-4 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span
                  className={`text-[10px] font-black uppercase px-3 py-1 rounded-full tracking-wider ${
                    activeLoc.isHeadquarters
                      ? "bg-emerald-100 text-[#0b3d1d]"
                      : "bg-slate-100 text-slate-800"
                  }`}
                >
                  {activeLoc.isHeadquarters ? "Main Consultation Centre" : "Branch Clinic"}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-[#0b3d1d] leading-tight">
                {activeLoc.name || activeLoc.town}
              </h3>

              <div className="space-y-3 text-xs sm:text-sm text-gray-700 pt-2">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="font-medium">
                    {displayAddress || activeLoc.town}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <span className="block font-medium">{activeLoc.workingHours}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span className="font-semibold text-[#0b3d1d]">{activeLoc.phone}</span>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 hover:text-emerald-950 bg-emerald-50 hover:bg-emerald-100 px-3.5 py-2 rounded-xl border border-emerald-200/60 transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-emerald-700" />
                <span>Get Driving Directions in Google Maps</span>
              </a>
            </div>
          </div>

          {/* Column 2: Interactive Google Map */}
          <div className="lg:col-span-5 min-h-[260px] flex flex-col justify-center">
            <div className="relative w-full h-full min-h-[240px] rounded-2xl overflow-hidden border border-emerald-100 shadow-inner bg-gray-100">
              <iframe
                src={mapUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "240px" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map of ${activeLoc.name}`}
                className="w-full h-full rounded-2xl"
              />
            </div>
          </div>

          {/* Column 3: Book & WhatsApp Action Box */}
          <div className="lg:col-span-3 space-y-3 bg-[#f8faf8] p-5 sm:p-6 rounded-2xl border border-emerald-100 text-center flex flex-col justify-center">
            <h4 className="text-base font-black text-[#0b3d1d]">
              Book Direct In-Person Visit
            </h4>
            <p className="text-xs text-gray-600">
              Schedule your appointment time with Dr. Simon Kitusawa at our clinic.
            </p>
            <div className="pt-2 flex flex-col gap-2.5">
              <button
                onClick={openConsultationModal}
                className="w-full bg-[#0b3d1d] hover:bg-emerald-900 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all hover:scale-102 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-amber-300" />
                <span>Book Appointment</span>
              </button>
              <a
                href={`https://wa.me/${activeLoc.whatsapp || "254757590590"}?text=${encodeURIComponent(
                  `Hello Nature Vital Center, I would like to book an in-person consultation at your ${activeLoc.town} clinic.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-colors hover:scale-102"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Centre</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

