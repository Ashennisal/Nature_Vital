"use client";

import React from "react";
import { Calendar, FileText, Home, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

const STEPS = [
  {
    step: "01",
    icon: Calendar,
    title: "Book Your Wellness Assessment",
    desc: "Connect with Dr. Simon Kitusawa or our clinic specialists via online booking, phone call, or WhatsApp to share your medical history and current symptoms.",
  },
  {
    step: "02",
    icon: FileText,
    title: "Receive a Natural Healing Plan",
    desc: "Get a personalized treatment protocol with targeted 100% organic herbal formulations, dietary adjustments, and detox steps crafted specifically for your body.",
  },
  {
    step: "03",
    icon: Home,
    title: "Heal Naturally from Home",
    desc: "Receive fast, discreet delivery anywhere in Kenya. Follow your daily protocol with ongoing guidance and support from our clinic team until full recovery.",
  },
];

export default function HowItWorksSteps() {
  const { openConsultationModal } = useCart();

  return (
    <section className="py-20 bg-gradient-to-b from-[#f8faf8] via-white to-[#f8faf8] border-y border-emerald-100/70 relative overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-64 bg-emerald-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="font-serif italic text-lg sm:text-xl text-[#9ea85b] font-semibold block">
            Simple 3-Step Journey
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b3d1d] tracking-tight leading-tight">
            How Nature Vital Healing Works
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-lg mx-auto">
            Experience gentle, structured recovery without surgical trauma or dependency.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {STEPS.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="group relative bg-white/95 backdrop-blur-md rounded-3xl p-8 sm:p-9 border border-emerald-100 shadow-xs hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Top Accent Gradient on Hover */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#0b3d1d] to-emerald-600 text-white flex items-center justify-center font-black shadow-md shadow-emerald-900/15 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7 text-emerald-100" />
                    </div>
                    <span className="text-4xl font-serif font-black text-emerald-900/10 group-hover:text-emerald-900/20 transition-colors select-none">
                      {s.step}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg font-black text-[#0b3d1d] group-hover:text-emerald-800 transition-colors">
                      {s.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>

                {/* Step Subtext Indicator */}
                <div className="pt-5 mt-5 border-t border-emerald-50">
                  <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
                    Step {s.step} Protocol
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <button
            onClick={openConsultationModal}
            className="bg-[#0b3d1d] hover:bg-emerald-900 text-white font-bold py-3.5 px-8 rounded-xl text-xs sm:text-sm shadow-md transition-all hover:scale-105 inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Start Your Assessment Today</span>
            <ArrowRight className="w-4 h-4 text-amber-300" />
          </button>
        </div>
      </div>
    </section>
  );
}
