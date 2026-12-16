"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { ShieldCheck, ArrowRight, Calendar, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";

const SLIDES = [
  {
    id: 1,
    tag: "Natural Medicine In Kenya",
    title: "Holistic Health, Root Cause Healing & 100% Organic Remedies",
    subtitle: "Over 72+ clinically-proven herbal formulations addressing Fibroids, Diabetes, Hypertension, Neuropathy, and Infertility with Dr. Simon Kitusawa.",
    image: "/images/bottles.png",
    bgGradient: "from-[#102d1d] via-[#1b432a] to-[#2b6844]",
    ctaText: "Shop Tested Remedies",
    ctaLink: "/shop",
  },
  {
    id: 2,
    tag: "Certified Natural Practitioners",
    title: "You Are What You Eat: Rebalance Your Cellular Vitality",
    subtitle: "Personalized consultations tailored to your body's exact metabolic and hormonal profile. No invasive surgery, just authentic botanical science.",
    image: "/images/remedies_cluster.png",
    bgGradient: "from-[#0d281a] via-[#173e27] to-[#255e3b]",
    ctaText: "Explore What We Offer",
    ctaLink: "/what-we-offer",
  },
  {
    id: 3,
    tag: "Specialized Women & Men Formulations",
    title: "ClearBalance, BP Harmony & Complete Body Detox Systems",
    subtitle: "Direct nationwide delivery in Kenya. 24/7 patient support and certified herbal guidance.",
    image: "/images/bottles.png",
    bgGradient: "from-[#163824] via-[#1f4e32] to-[#2d734a]",
    ctaText: "Browse Conditions We Treat",
    ctaLink: "/conditions-we-treat",
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { openConsultationModal } = useCart();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const slide = SLIDES[currentSlide];

  return (
    <div className="relative w-full bg-[#143522] overflow-hidden text-white min-h-[420px] sm:min-h-[480px] lg:min-h-[520px] flex items-center">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent z-10" />
      <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-emerald-400/10 blur-3xl pointer-events-none" />

      {/* Slide Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 py-12 sm:py-16 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{slide.tag}</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight sm:leading-tight text-white">
              {slide.title}
            </h1>

            <p className="text-xs sm:text-base text-gray-200 leading-relaxed max-w-2xl font-normal">
              {slide.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                href={slide.ctaLink}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl text-sm flex items-center gap-2 shadow-lg transition-transform hover:-translate-y-0.5"
              >
                <span>{slide.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={openConsultationModal}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-xs font-semibold px-6 py-3.5 rounded-xl text-sm flex items-center gap-2 transition-colors cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-emerald-300" />
                <span>Book Consultation</span>
              </button>
            </div>

            {/* Certifications Badge */}
            <div className="pt-4 flex items-center gap-3 text-xs text-emerald-200">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Certified Herbal Practice: <strong>PVT-KDS97JEY</strong></span>
              </div>
            </div>
          </div>

          {/* Image Showcase */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-4/3 rounded-2xl overflow-hidden p-2">
              <Image
                src={slide.image}
                alt="Nature Vital remedies"
                fill
                priority
                className="object-contain drop-shadow-2xl transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-xs transition-colors"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-xs transition-colors"
        aria-label="Next Slide"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        {SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === currentSlide ? "w-8 bg-emerald-400" : "w-2 bg-white/40"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
