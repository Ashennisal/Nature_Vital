"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Award,
  Target,
  Eye,
  CheckCircle2,
  XCircle,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Sparkles,
  ArrowRight,
  HeartPulse,
  Leaf,
  Clock,
  Building2,
  Stethoscope,
  Check,
  Navigation,
  Globe,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { ClientServices, ClinicLocationType, INITIAL_CLINIC_LOCATIONS } from "@/lib/clientServices";

const ALKALINE_FOODS = [
  "Green leafy vegetables (spinach, kale, amaranth)",
  "Garlic & Ginger",
  "Onions, Tomatoes (ripe), Cucumber, Avocados & Carrots",
  "Broccoli & Beetroot",
  "Fruits (Lemons, Oranges, Apples, Bananas, Grapes, Watermelon, Pineapples, Papaya, Mangoes)",
  "Millet, Sorghum & Oats",
  "Amaranth grain",
  "Herbal teas (moringa, hibiscus, lemongrass)",
  "Coconut water",
  "Olive oil & Flaxseeds",
];

const ACIDIC_FOODS = [
  "Red meat (beef, mutton, pork)",
  "Chicken (especially fried), Eggs",
  "Milk and dairy products (cheese, butter, yogurt)",
  "Processed sugars & sweets",
  "Wheat products (white bread, pasta)",
  "White rice",
  "Carbonated drinks (sodas) & Alcohol",
  "Refined vegetable oils (corn oil, sunflower oil)",
  "Fried foods & Processed snacks (crisps, biscuits)",
  "Excessive table salt",
  "Coffee & Artificial sweeteners",
];

const ALKALINE_BENEFITS = [
  {
    title: "Supports Stomach Health",
    desc: "Promotes digestion and invigorates stomach function.",
  },
  {
    title: "Boosts Immunity & Aids Weight Loss",
    desc: "Strengthens the immune system and helps regulate body weight naturally.",
  },
  {
    title: "Reduces Fever (Antipyretic)",
    desc: "Helps lower high body temperature during fevers.",
  },
  {
    title: "Provides Pain Relief & Promotes Calmness",
    desc: "Analgesic & sedative properties that ease pain, tension, and mental stress.",
  },
  {
    title: "Regulates Hormonal Balance",
    desc: "Supports healthy endocrine function, reproductive stability, and gland balance.",
  },
  {
    title: "Improves Blood Circulation",
    desc: "Softens arterial walls, reducing tension and enhancing cardiovascular health.",
  },
  {
    title: "Helps Manage Cholesterol & Allergies",
    desc: "Offers proven therapeutic benefits for lipid profiles and allergic flare-ups.",
  },
  {
    title: "Relieves Constipation & Strengthens Spleen",
    desc: "Stimulates bowel peristalsis and strengthens spleen digestion.",
  },
  {
    title: "Supports Gastric Healing",
    desc: "Highly beneficial for healing duodenal ulcers, acid reflux, and chronic gastritis.",
  },
  {
    title: "Improves Skin Health",
    desc: "Promotes radiant, clear skin and alleviates psoriasis, acne, and eczema naturally.",
  },
];

const CLINICS = [
  {
    town: "Mlolongo (Main Centre)",
    address: "Connection Plaza 1st Floor, Hotel Connections, Mombasa Road, Mlolongo, Kenya.",
    email: "info@naturevitalcenter.com",
    phones: "+254 757 590 590 / +254 721 488 888",
  },
  {
    town: "Machakos Town",
    address: "Asante House, 1st Floor, Room 4, Machakos Town (Opposite Susu Center).",
    email: "info@naturevitalcenter.com",
    phones: "+254 757 590 590 / +254 721 488 888",
  },
  {
    town: "Matuu Town",
    address: "MB Plaza, 1st Floor, Room D-6, Matuu Town (Above Co-operative Bank).",
    email: "info@naturevitalcenter.com",
    phones: "+254 757 590 590 / +254 721 488 888",
  },
];

export default function AboutUsPage() {
  const { openConsultationModal } = useCart();
  const [clinicLocations, setClinicLocations] = useState<ClinicLocationType[]>(INITIAL_CLINIC_LOCATIONS);

  useEffect(() => {
    try {
      const locs = ClientServices.getLocations();
      if (locs && locs.length > 0) {
        setClinicLocations(locs);
      }
    } catch {}
  }, []);

  return (
    <div className="bg-white">
      {/* 1. Clean Centered Proportional About Us Hero Section */}
      <section className="min-h-[calc(100vh-80px)] flex flex-col justify-center items-center py-20 bg-white relative">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-7 my-auto">
          {/* Script Subtitle (+10%) */}
          <span className="font-serif italic text-2xl sm:text-[28px] text-[#9ea85b] font-semibold block">
            About Us
          </span>

          {/* Main Title (+10%) */}
          <h1 className="text-4xl sm:text-5xl md:text-[54px] lg:text-[58px] font-black text-[#0b3d1d] tracking-tight leading-[1.15]">
            Your Home of Wellness
          </h1>

          {/* Lead Sentences (+10%) */}
          <div className="space-y-5 pt-1 text-center">
            <p className="text-xl sm:text-2xl md:text-[26px] text-[#0b3d1d] font-normal">
              We are{" "}
              <span className="font-serif italic text-[#9ea85b] font-semibold text-2xl sm:text-3xl md:text-[34px]">
                Nature Vital Wellness Centre,
              </span>
            </p>

            <p className="text-base sm:text-lg md:text-[20px] text-[#0b3d1d] font-normal leading-relaxed max-w-3xl mx-auto">
              your trusted source of <strong className="font-bold">100% natural healing</strong>. From detox programs and herbal therapies to nutritional guidance and holistic wellness practices, we are here to help you restore your body, mind, and spirit <span className="font-bold">&mdash;naturally</span>.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Authentic Holistic Healing & Our Story Section with Clean Background */}
      <section className="py-20 sm:py-28 bg-[#fbfdfb] border-y border-gray-100 relative">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: Big Remedies Cluster Image */}
            <div className="lg:col-span-6 flex justify-center relative">
              <div className="relative w-full max-w-lg aspect-4/3 sm:aspect-square flex items-center justify-center">
                <Image
                  src="/images/bottles.png"
                  alt="Nature Vital Natural Remedies Cluster"
                  fill
                  priority
                  className="object-contain drop-shadow-xl"
                />
              </div>
            </div>

            {/* Right Column: 4 Authentic Paragraphs + Doctor Signature */}
            <div className="lg:col-span-6 space-y-5 text-gray-700 text-sm sm:text-base leading-relaxed">
              <p>
                We specialize in <strong>holistic health solutions</strong> through <strong>100% natural medicine</strong>, blending time-honored herbal practices with modern diagnostic techniques. Rooted in <strong>faith, tradition, and science</strong>, our approach is designed to support deep, lasting healing &mdash; gently, naturally, and without side effects.
              </p>

              <p>
                As <strong>Certified Natural Medicine Practitioners (Reg. No: PVT-KDS97JEY)</strong>, we focus on treating the root causes of illness, not just the symptoms. Our goal is to help each person unlock their body’s natural ability to heal, thrive, and maintain lifelong wellness.
              </p>

              <p>
                Our story began with our founder, <strong>Simon Kitusawa</strong>, whose deep passion for natural healing grew from a desire to offer better, safer alternatives to conventional medicine. After personally witnessing the side effects and limitations of modern treatments, he turned to the natural world &mdash; uncovering powerful remedies and knowledge passed down for generations.
              </p>

              <p>
                What began as one man’s mission has evolved into a growing movement. Today, <strong>Nature Vital Wellness Centre</strong> is proud to serve individuals and families across Kenya and beyond &mdash; delivering trusted, affordable, and effective care powered by nature.
              </p>

              {/* Founder Signature Info */}
              <div className="pt-4 flex items-center gap-3.5 border-t border-gray-100">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-amber-400/80 shadow-xs shrink-0">
                  <Image
                    src="/images/doctor_photo.png"
                    alt="Simon Kitusawa"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-[#0b3d1d] text-base leading-tight">
                    Simon Kitusawa
                  </h4>
                  <p className="text-xs text-[#9ea85b] font-semibold">
                    Founder & Head Doctor
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Mission & Vision Cards */}
      <section className="py-16 sm:py-20 bg-white border-b border-emerald-100/60">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="group relative bg-gradient-to-br from-[#f9fbf9] to-white p-8 sm:p-10 rounded-3xl border border-emerald-100 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 space-y-4 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#0b3d1d] to-emerald-600 text-white flex items-center justify-center font-black shadow-md shadow-emerald-900/15 group-hover:scale-110 transition-transform">
                <Target className="w-7 h-7 text-emerald-100" />
              </div>
              <h3 className="text-2xl font-black text-[#0b3d1d]">
                Our Mission
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                To be Africa’s leading centre for natural healing by restoring confidence in traditional, God-given remedies that support total body wellness &mdash; safely and without side effects.
              </p>
            </div>

            {/* Vision */}
            <div className="group relative bg-gradient-to-br from-[#f9fbf9] to-white p-8 sm:p-10 rounded-3xl border border-emerald-100 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 space-y-4 overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-600 to-amber-400 text-white flex items-center justify-center font-black shadow-md shadow-amber-900/15 group-hover:scale-110 transition-transform">
                <Eye className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-black text-[#0b3d1d]">
                Our Vision
              </h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                To help individuals achieve vibrant health by offering holistic, accessible, and affordable natural treatments backed by expertise, spiritual truth, and evidence-based care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Philosophy: Healing Through Nature (Modern & Unique Design) */}
      <section className="py-20 bg-gradient-to-b from-[#fbfdfb] via-[#f0f7f2] to-[#fbfdfb] relative overflow-hidden border-y border-emerald-100/70">
        {/* Subtle Ambient Decorative Lights */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-gradient-to-r from-emerald-200/30 via-amber-200/20 to-teal-200/30 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 right-10 w-72 h-72 bg-emerald-300/15 rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-xs font-bold text-[#0b3d1d] shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>Foundational Healing Principles</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b3d1d] tracking-tight leading-tight">
              Our Philosophy: <span className="text-[#9ea85b] italic font-serif font-normal">Healing Through Nature</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-2xl mx-auto">
              We believe that &ldquo;all diseases are curable&rdquo; if we return to nature and listen to the body’s innate wisdom. Our care model is built upon three transformative pillars:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 01 */}
            <div className="group relative bg-white/90 backdrop-blur-md p-8 sm:p-9 rounded-[28px] border border-emerald-100/90 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              {/* Top Gradient Active Border */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 to-teal-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              

              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  {/* Glowing Icon Pod */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#0b3d1d] to-emerald-600 flex items-center justify-center text-white shadow-md shadow-emerald-900/20 group-hover:scale-110 transition-transform duration-300">
                    <Leaf className="w-7 h-7 text-emerald-100" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60">
                    Herbal Science
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-xl font-black text-[#0b3d1d] group-hover:text-emerald-800 transition-colors">
                    Natural Medicine Works
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    We rely on time-tested botanical formulas, whole-plant extracts, and African herbal wisdom proven over generations to treat illness without toxic side effects.
                  </p>
                </div>
              </div>

              {/* Bottom Key Highlight Pill */}
              <div className="pt-6 mt-6 border-t border-emerald-50">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0b3d1d]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>100% God-Given Botanical Remedies</span>
                </div>
              </div>
            </div>

            {/* Pillar 02 */}
            <div className="group relative bg-white/90 backdrop-blur-md p-8 sm:p-9 rounded-[28px] border border-amber-100/90 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              {/* Top Gradient Active Border */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              

              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  {/* Glowing Icon Pod */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-600 to-amber-400 flex items-center justify-center text-white shadow-md shadow-amber-900/20 group-hover:scale-110 transition-transform duration-300">
                    <HeartPulse className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200/60">
                    Regeneration
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-xl font-black text-[#0b3d1d] group-hover:text-emerald-800 transition-colors">
                    Your Body Can Heal Itself
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    When cleansed of accumulated toxins and nourished with optimal 80/20 alkaline nutrition, human cells regenerate their natural vitality and self-defense mechanisms.
                  </p>
                </div>
              </div>

              {/* Bottom Key Highlight Pill */}
              <div className="pt-6 mt-6 border-t border-amber-50">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0b3d1d]">
                  <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Cellular Detox & Natural Recovery</span>
                </div>
              </div>
            </div>

            {/* Pillar 03 */}
            <div className="group relative bg-white/90 backdrop-blur-md p-8 sm:p-9 rounded-[28px] border border-teal-100/90 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between overflow-hidden">
              {/* Top Gradient Active Border */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-500 to-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              

              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  {/* Glowing Icon Pod */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-teal-700 to-[#0b3d1d] flex items-center justify-center text-white shadow-md shadow-teal-900/20 group-hover:scale-110 transition-transform duration-300">
                    <ShieldCheck className="w-7 h-7 text-emerald-200" />
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-teal-50 text-teal-900 border border-teal-200/60">
                    Empowerment
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-xl font-black text-[#0b3d1d] group-hover:text-emerald-800 transition-colors">
                    Prevention is Power
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    We not only formulate medicine &mdash; we educate. Our approach empowers each person with dietary awareness and lifestyle habits to sustain vibrant health for a lifetime.
                  </p>
                </div>
              </div>

              {/* Bottom Key Highlight Pill */}
              <div className="pt-6 mt-6 border-t border-teal-50">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0b3d1d]">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Lifelong Wellness & Education</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Nutritional Model (80% Alkaline / 20% Acidic - Modern Interactive Design) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 space-y-14">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-[#0b3d1d]">
              <Leaf className="w-3.5 h-3.5 text-emerald-600" />
              <span>Nutrition & Cellular Balance</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b3d1d] tracking-tight">
              Our Nutritional Model
            </h2>
            <p className="text-sm text-gray-700 leading-relaxed">
              <strong>&ldquo;You Are What You Eat&rdquo;</strong> isn’t just a slogan &mdash; it’s the physiological cornerstone of natural recovery. We advocate an <strong>80% Alkaline / 20% Acidic</strong> dietary ratio to neutralize chronic acidity, halt systemic inflammation, and enable cell regeneration.
            </p>

            {/* Visual 80/20 Ratio Indicator Bar */}
            <div className="pt-2 max-w-xl mx-auto">
              <div className="h-4 w-full rounded-full bg-rose-100 overflow-hidden flex p-0.5 border border-emerald-200">
                <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full w-[80%] flex items-center justify-end pr-2">
                  <span className="text-[9px] font-black text-white">80% ALKALINE</span>
                </div>
                <div className="h-full w-[20%] flex items-center justify-center">
                  <span className="text-[9px] font-black text-rose-600">20%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Alkaline Foods Card */}
            <div className="bg-gradient-to-br from-[#f4f9f5] to-white p-8 sm:p-10 rounded-3xl border-2 border-emerald-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-emerald-200/80 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-black">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-[#0b3d1d]">
                      Alkaline Foods
                    </h3>
                    <p className="text-xs text-emerald-700 font-semibold">Recommended 80% of Daily Diet</p>
                  </div>
                </div>
                <span className="bg-emerald-600 text-white text-xs font-black px-3.5 py-1.5 rounded-full uppercase shadow-xs">
                  80%
                </span>
              </div>
              
              <p className="text-xs text-gray-600 leading-relaxed italic bg-emerald-100/40 p-3.5 rounded-xl border border-emerald-200/60">
                These living plant foods neutralize metabolic acidosis, oxygenate the bloodstream, and fuel cellular repair.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {ALKALINE_FOODS.map((food, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-gray-800 font-medium bg-white p-2.5 rounded-xl border border-emerald-100 shadow-2xs">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{food}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Acidic Foods Card */}
            <div className="bg-gradient-to-br from-[#fff9f9] to-white p-8 sm:p-10 rounded-3xl border-2 border-rose-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-rose-200/80 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500 text-white flex items-center justify-center font-black">
                    <XCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-rose-950">
                      Acidic Foods
                    </h3>
                    <p className="text-xs text-rose-600 font-semibold">Limit to 20% or Less</p>
                  </div>
                </div>
                <span className="bg-rose-500 text-white text-xs font-black px-3.5 py-1.5 rounded-full uppercase shadow-xs">
                  20% Max
                </span>
              </div>

              <p className="text-xs text-gray-600 leading-relaxed italic bg-rose-100/40 p-3.5 rounded-xl border border-rose-200/60">
                Excess acidic consumption promotes chronic inflammation, organ fatigue, and metabolic degeneration.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {ACIDIC_FOODS.map((food, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-gray-800 bg-white p-2.5 rounded-xl border border-rose-100 shadow-2xs">
                    <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>{food}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Benefits of Alkaline Foods (10 Interactive Cards) */}
      <section className="py-20 bg-[#f8faf8] border-y border-emerald-100/60 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/70 text-[#0b3d1d] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#9ea85b]" />
              <span>Proven Therapeutic Impact</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0b3d1d] tracking-tight">
              10 Vital Benefits of Alkaline Foods
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-xl mx-auto">
              Adopting an 80% alkaline nutritional intake directly powers 10 key biological rejuvenation processes:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
            {ALKALINE_BENEFITS.map((b, idx) => (
              <div
                key={idx}
                className="group bg-white p-6 rounded-2xl border border-emerald-100/80 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex items-start gap-4"
              >
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#0b3d1d] to-emerald-600 text-white font-black flex items-center justify-center shrink-0 shadow-md shadow-emerald-900/15 group-hover:scale-105 transition-transform text-sm">
                  {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-black text-[#0b3d1d] group-hover:text-emerald-700 transition-colors">
                    {b.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {b.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Visit Us - Find Our Clinics (Mlolongo, Machakos, Matuu) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100/70 text-[#0b3d1d] text-xs font-bold">
              <Building2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Kenya Clinic Locations</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0b3d1d] tracking-tight">
              Visit Our Physical Clinics
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 max-w-xl mx-auto">
              Walk into any of our licensed clinic locations in Kenya for live herbal consultations, diagnostic evaluations, and remedy pickup.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {clinicLocations.map((clinic, idx) => {
              const mapUrl =
                clinic.mapEmbedUrl ||
                `https://maps.google.com/maps?q=${encodeURIComponent(
                  `${clinic.building || ""} ${clinic.address || ""} ${clinic.town || "Kenya"}`
                )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

              const directionsUrl =
                clinic.mapDirectionsUrl ||
                `https://maps.google.com/?q=${encodeURIComponent(
                  `${clinic.name || ""} ${clinic.building || ""} ${clinic.town || "Kenya"}`
                )}`;

              return (
                <div
                  key={clinic.id || idx}
                  className="group relative bg-gradient-to-br from-[#f9fbf9] to-white p-6 sm:p-7 rounded-3xl border border-emerald-100 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between space-y-5 overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-emerald-500 to-amber-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[10px] font-black uppercase px-3 py-1 rounded-full ${
                          clinic.isHeadquarters || idx === 0
                            ? "bg-emerald-100 text-[#0b3d1d]"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {clinic.isHeadquarters || idx === 0 ? "Main Centre" : "Branch Clinic"}
                      </span>
                      <span className="text-[11px] font-bold text-gray-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{clinic.workingHours || "Mon - Sat"}</span>
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-black text-[#0b3d1d]">
                        {clinic.town}
                      </h3>
                      {clinic.name && clinic.name !== clinic.town && (
                        <p className="text-xs text-gray-500 font-semibold mt-0.5">{clinic.name}</p>
                      )}
                    </div>

                    <div className="space-y-2.5 text-xs text-gray-700 pt-2 border-t border-gray-100">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>
                          {clinic.building ? `${clinic.building}, ` : ""}
                          {clinic.address}
                        </span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="font-semibold">{clinic.phone || "+254 757 590 590 / +254 721 488 888"}</span>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <Mail className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{clinic.email || "info@naturevitalcenter.com"}</span>
                      </div>
                    </div>

                    {/* Google Map Embed */}
                    <div className="space-y-1.5 pt-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-gray-600 flex items-center gap-1">
                          <Globe className="w-3 h-3 text-emerald-600" />
                          <span>Google Map</span>
                        </span>
                        <a
                          href={directionsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-emerald-700 hover:text-emerald-950 font-bold flex items-center gap-1"
                        >
                          <Navigation className="w-3 h-3" />
                          <span>Directions</span>
                        </a>
                      </div>

                      <div className="relative w-full h-40 rounded-2xl overflow-hidden border border-emerald-100 shadow-inner bg-gray-100">
                        <iframe
                          src={mapUrl}
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          allowFullScreen={false}
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title={`Map of ${clinic.town} clinic`}
                          className="w-full h-full"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-gray-100">
                    <a
                      href={`https://wa.me/${clinic.whatsapp || "254757590590"}?text=${encodeURIComponent(
                        `Hello Nature Vital, I am inquiring about your ${clinic.town} clinic.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs transition-colors hover:scale-102"
                    >
                      <span>WhatsApp {clinic.town} Clinic</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Take Control of Your Health CTA */}
      <section className="bg-gradient-to-r from-[#0b3d1d] via-[#0d4a24] to-[#0b3d1d] text-white py-16 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-800/80 border border-emerald-600 text-amber-300 text-xs font-bold">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>Personalized Natural Medicine Care</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight">
            Take Control of Your Health &mdash; Naturally
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100 max-w-xl mx-auto leading-relaxed">
            Begin your journey towards root-cause healing with Dr. Simon Kitusawa. Book your consultation or explore our online dispensary today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={openConsultationModal}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-black py-3.5 px-8 rounded-xl text-xs sm:text-sm shadow-md transition-all hover:scale-105 cursor-pointer"
            >
              Book Wellness Consultation
            </button>
            <Link
              href="/shop"
              className="bg-white/10 hover:bg-white/20 text-white font-bold py-3.5 px-8 rounded-xl text-xs sm:text-sm border border-white/20 transition-colors"
            >
              Shop All 72+ Remedies
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
