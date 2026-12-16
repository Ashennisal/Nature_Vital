"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { CheckCircle2, Calendar, ChevronLeft, ChevronRight } from "lucide-react";
import {
  ClientServices,
  HeroPhilosophyContentType,
  INITIAL_HERO_PHILOSOPHY_CONTENT,
} from "@/lib/clientServices";

export default function PhilosophySection() {
  const { openConsultationModal } = useCart();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [regNo, setRegNo] = useState("PVT-KDS97JEY");
  const [content, setContent] = useState<HeroPhilosophyContentType>(INITIAL_HERO_PHILOSOPHY_CONTENT);

  useEffect(() => {
    const syncContent = () => {
      try {
        const settings = ClientServices.getClinicSettings();
        if (settings?.registrationNumber) {
          setRegNo(settings.registrationNumber);
        }
        const heroContent = ClientServices.getHeroPhilosophyContent();
        setContent(heroContent);
        setCurrentSlide((prev) =>
          heroContent.slides.length > 0 ? prev % heroContent.slides.length : 0
        );
      } catch {}
    };

    syncContent();
    window.addEventListener("naturevital_data_updated", syncContent);
    return () => window.removeEventListener("naturevital_data_updated", syncContent);
  }, []);

  const slides = content.slides.length > 0 ? content.slides : INITIAL_HERO_PHILOSOPHY_CONTENT.slides;
  const safeSlideIndex = currentSlide % slides.length;

  // Automatic slide rotation every 4.5s
  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const resolvedParagraph1 = content.paragraph1.replace(/\{\{regNo\}\}/g, regNo);

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-white via-[#f7faf8] to-white relative overflow-hidden">
      {/* Background Ambient Glowing Auras */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-[340px] sm:w-[480px] h-[340px] sm:h-[480px] bg-emerald-300/25 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute top-12 right-12 w-[300px] sm:w-[440px] h-[300px] sm:h-[440px] bg-amber-300/25 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-6 left-1/3 w-[260px] h-[260px] bg-teal-200/20 rounded-full blur-2xl pointer-events-none -z-0" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Authentic Medicine Cluster Image with Slideshow & Glowing Aura */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center">
            {/* Luminous Glow behind Bottles */}
            <div className="absolute inset-0 max-w-sm sm:max-w-md mx-auto bg-gradient-to-tr from-emerald-400/30 via-amber-300/30 to-teal-300/25 rounded-full blur-3xl -z-10 transform scale-110" />

            <div className="relative w-full max-w-lg aspect-4/3 sm:aspect-square flex items-center justify-center">
              {slides.map((slide, idx) => (
                <div
                  key={slide.id || idx}
                  className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 transform ${
                    idx === safeSlideIndex
                      ? "opacity-100 scale-100 translate-x-0"
                      : "opacity-0 scale-95 pointer-events-none"
                  }`}
                >
                  {slide.image.startsWith("data:") ? (
                    <img
                      src={slide.image}
                      alt={slide.alt || "Nature Vital Remedy"}
                      className="w-full h-full object-contain drop-shadow-2xl"
                    />
                  ) : (
                    <Image
                      src={slide.image}
                      alt={slide.alt || "Nature Vital Remedy"}
                      fill
                      priority={idx === 0}
                      className="object-contain drop-shadow-2xl"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Slide Indicators & Navigation */}
            {slides.length > 1 && (
              <div className="flex items-center gap-2 mt-4 z-20">
                <button
                  onClick={() => setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
                  className="w-7 h-7 rounded-full bg-white/80 hover:bg-white text-gray-700 shadow-xs flex items-center justify-center transition-all cursor-pointer"
                  title="Previous remedy"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-1.5 px-2">
                  {slides.map((slide, idx) => (
                    <button
                      key={slide.id || idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === safeSlideIndex ? "w-6 bg-[#0b3d1d]" : "w-2 bg-gray-300 hover:bg-gray-400"
                      }`}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
                  className="w-7 h-7 rounded-full bg-white/80 hover:bg-white text-gray-700 shadow-xs flex items-center justify-center transition-all cursor-pointer"
                  title="Next remedy"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {slides[safeSlideIndex]?.caption && (
              <span className="text-[11px] font-bold text-emerald-900 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200/60 mt-2">
                ✨ {slides[safeSlideIndex].caption}
              </span>
            )}
          </div>

          {/* Right Column: Dynamic CMS Text */}
          <div className="lg:col-span-6 space-y-5">
            {/* Script subtitle & Heading */}
            <div>
              <span className="font-serif italic text-lg sm:text-xl text-[#9ea85b] tracking-wide block font-semibold">
                {content.scriptSubtitle}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b3d1d] tracking-tight leading-tight mt-1">
                {content.heading}
              </h2>
            </div>

            {resolvedParagraph1 && (
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                {resolvedParagraph1}
              </p>
            )}

            {content.paragraph2 && (
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                {content.paragraph2}
              </p>
            )}

            {/* Key Pillars */}
            {content.pillars.length > 0 && (
              <div className="space-y-2.5 pt-2">
                {content.pillars.map((pillar, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-gray-800 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{pillar}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Action buttons */}
            <div className="pt-3 flex flex-wrap items-center gap-4">
              <button
                onClick={openConsultationModal}
                className="bg-[#0b3d1d] hover:bg-emerald-900 text-white font-bold px-6 py-3.5 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all hover:scale-105 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-amber-300" />
                <span>Book Direct Consultation</span>
              </button>

              <Link
                href="/about-us"
                className="text-xs sm:text-sm font-bold text-emerald-800 hover:text-emerald-950 underline underline-offset-4"
              >
                Read More About Us →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
