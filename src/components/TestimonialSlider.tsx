"use client";

import React from "react";
import { INITIAL_TESTIMONIALS } from "@/lib/initialData";
import { Star, Quote, CheckCircle2 } from "lucide-react";

export default function TestimonialSlider() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-2">
            <span>Verified Patient Outcomes</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#1b432a]">
            Healing Stories From Real Kenyans
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-2">
            Hear from men and women across Nairobi, Mombasa, Kisumu, and Nakuru who restored their vitality with Nature Vital natural therapies.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INITIAL_TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-[#f9fbf9] p-6 rounded-2xl border border-emerald-100 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-emerald-200" />
                </div>

                <span className="inline-block bg-emerald-100/70 text-emerald-900 text-[10px] font-bold px-2.5 py-0.5 rounded-full mb-3 uppercase">
                  {item.condition}
                </span>

                <p className="text-xs text-gray-700 leading-relaxed italic">
                  &ldquo;{item.review}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-emerald-100/80 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-gray-900">{item.name}</h4>
                  <span className="text-[11px] text-gray-500">{item.location}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px] text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Verified Patient</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
