"use client";

import React, { useState, useEffect } from "react";
import { MapPin, Phone, Mail, Clock, Truck, ShieldCheck, Navigation, ExternalLink, MessageCircle } from "lucide-react";
import { ClientServices, ClinicLocationType, INITIAL_CLINIC_LOCATIONS } from "@/lib/clientServices";

export default function OurLocationsPage() {
  const [locations, setLocations] = useState<ClinicLocationType[]>(INITIAL_CLINIC_LOCATIONS);

  useEffect(() => {
    const loadLocs = () => {
      try {
        const locs = ClientServices.getLocations();
        if (locs && locs.length > 0) {
          setLocations(locs);
        }
      } catch {}
    };

    loadLocs();
    window.addEventListener("naturevital_data_updated", loadLocs);
    return () => window.removeEventListener("naturevital_data_updated", loadLocs);
  }, []);

  return (
    <div className="bg-[#fcfdfc] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase">
            <MapPin className="w-3.5 h-3.5" />
            <span>Kenya Clinics & Consultation Hubs</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#0b3d1d] tracking-tight">
            Our Locations Across Kenya
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto">
            Visit Dr. Simon Kitusawa at our main Mlolongo centre or branches in Machakos and Matuu for in-person natural consultations, or receive same-day parcel dispatch across Kenya.
          </p>
        </div>

        {/* Location Cards with Interactive Maps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {locations.map((loc) => (
            <div
              key={loc.id}
              className={`bg-white rounded-3xl overflow-hidden border transition-all shadow-sm hover:shadow-md flex flex-col justify-between ${
                loc.isHeadquarters
                  ? "border-emerald-500 ring-2 ring-emerald-500/20"
                  : "border-gray-200"
              }`}
            >
              {/* Card Header & Details */}
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    {loc.isHeadquarters && (
                      <span className="bg-emerald-700 text-white font-black text-[10px] uppercase px-3 py-1 rounded-full mb-2 inline-block tracking-wider shadow-2xs">
                        Main Headquarters & Clinic
                      </span>
                    )}
                    <h3 className="text-xl font-black text-[#0b3d1d] leading-tight">
                      {loc.name}
                    </h3>
                    <p className="text-xs text-emerald-800 font-bold mt-0.5">
                      📍 {loc.town}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 text-xs text-gray-700 pt-2 border-t border-gray-100">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      {loc.building && <strong className="block text-gray-900 font-semibold">{loc.building}</strong>}
                      <span className="text-gray-600">{loc.address || loc.town}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                    <div>
                      <strong className="block text-[11px] text-gray-500 uppercase font-bold">Helpline Phones:</strong>
                      <a href="tel:+254757590590" className="hover:text-emerald-700 font-black text-[#0b3d1d] block">
                        {loc.phone || "+254 757 590 590 / +254 721 488 888"}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                    <a href={`mailto:${loc.email}`} className="hover:text-emerald-700 font-medium">
                      {loc.email}
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{loc.workingHours}</span>
                  </div>
                </div>
              </div>

              {/* Interactive Location Map Embed */}
              <div className="px-6 pb-6 space-y-4">
                <div className="relative w-full h-52 sm:h-60 rounded-2xl overflow-hidden border border-gray-200 bg-gray-100 shadow-inner">
                  <iframe
                    title={`${loc.name} Map`}
                    src={loc.mapEmbedUrl}
                    className="w-full h-full border-0"
                    loading="lazy"
                    allowFullScreen
                  />
                </div>

                {/* Card Action Buttons */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={loc.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#0b3d1d] hover:bg-emerald-900 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-xs transition-colors cursor-pointer"
                  >
                    <Navigation className="w-3.5 h-3.5 text-amber-300" />
                    <span>Get Directions</span>
                    <ExternalLink className="w-3 h-3 text-white/70 ml-0.5" />
                  </a>

                  <a
                    href={`https://wa.me/${loc.whatsapp || "254757590590"}?text=${encodeURIComponent(`Hello Nature Vital Center, I would like to visit or inquire about the ${loc.town} clinic.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#25D366] text-slate-950 font-bold text-xs py-2.5 px-4 rounded-xl hover:bg-[#1ebe5d] transition-colors shadow-xs"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Clinic</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
