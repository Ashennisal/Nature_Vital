"use client";

import React from "react";
import { Stethoscope, Sparkles, Apple, HeartPulse, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

const SERVICES = [
  {
    icon: Stethoscope,
    title: "Free Consultation & Testing",
    desc: "Comprehensive diagnostic assessment of your symptoms, medical background, and lifestyle factors with our certified specialists.",
  },
  {
    icon: Sparkles,
    title: "Detox & Internal Cleansing",
    desc: "Full-body organ purification targeting the colon, kidneys, and liver to eliminate stubborn toxins and cellular debris.",
  },
  {
    icon: Apple,
    title: "Mind-Body, Nutritional & Massage Therapies",
    desc: "Targeted alkaline nutrition guidance, anti-inflammatory meal planning, and holistic therapies to restore bodily balance.",
  },
  {
    icon: HeartPulse,
    title: "Traditional & Alternative Medicine",
    desc: "Clinically-proven organic botanical extractions formulated according to ancient herbal science and modern physiological safety.",
  },
];

export default function OurServicesSection() {
  const { openConsultationModal } = useCart();

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="font-serif italic text-lg text-[#9ea85b] font-semibold block mb-1">
            Comprehensive Natural Care
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0b3d1d] tracking-tight">
            Our Services
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-2">
            Integrated natural healthcare programs tailored to restore your optimal well-being.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={idx}
                className="bg-[#f9fbf9] p-6 rounded-3xl border border-emerald-100/70 hover:border-emerald-300 transition-all flex flex-col justify-between space-y-4 hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-white shadow-2xs text-[#0b3d1d] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-black text-[#0b3d1d]">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {srv.desc}
                  </p>
                </div>

                <button
                  onClick={openConsultationModal}
                  className="text-xs font-bold text-[#0b3d1d] hover:text-emerald-700 inline-flex items-center gap-1 pt-2 cursor-pointer"
                >
                  <span>Book This Service</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
