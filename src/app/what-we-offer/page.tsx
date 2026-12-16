"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ChevronRight, Check, Leaf, Sparkles, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";

const ACCORDION_ITEMS = [
  {
    id: 1,
    title: "Free Natural Health Consultations",
    desc: "We begin every journey with a full-body evaluation by our certified natural medicine practitioners.",
    subtitle: "This includes:",
    points: [
      "Health history & lifestyle evaluation",
      "Pulse and tongue diagnosis",
      "Body constitution analysis (Ayurveda/CTM)",
      "Stress and energy evaluation",
      "Personalized diet and lifestyle guidance",
      "Natural supplement & remedy recommendations",
    ],
  },
  {
    id: 2,
    title: "Detox & Internal Cleansing Programs",
    desc: "Gentle, herbal-based programs to remove toxins and restore the body’s natural balance and immunity.",
    subtitle: "Detox programs include:",
    points: [
      "Blood purification",
      "Gut detox & cleansing",
      "Liver and kidney detox",
      "Parasite and worm elimination",
      "Immune system activation",
      "Constipation relief and digestive reset",
      "Long-term toxin prevention strategies",
    ],
  },
  {
    id: 3,
    title: "Mind-Body Therapies & Massage",
    desc: "We care for the whole person—body, mind, and spirit. These therapies promote calm, energy flow, and emotional wellness.",
    subtitle: "Therapies include:",
    points: [
      "Guided meditation, yoga, and breathing exercises",
      "Herbal full-body massage (in all branches)",
      "Circulation and lymphatic stimulation",
      "Nervous system relaxation",
      "Endocrine function balancing (hormonal health)",
    ],
  },
  {
    id: 4,
    title: "Alternative & Traditional Medicine",
    desc: "We integrate powerful traditional healing systems into personalized care plans.",
    subtitle: "Our therapies draw from:",
    points: [
      "Chinese Traditional Medicine (CTM)",
      "Ayurveda (Indian Herbal Science)",
      "Energy healing and chakra balancing",
      "Homeopathy",
      "Acupuncture (both needle-free and traditional)",
    ],
  },
  {
    id: 5,
    title: "Natural Pharmacy & Lab-Tested Formulations",
    desc: "Our in-house natural pharmacy offers pure, lab-tested formulations for a wide range of conditions.",
    subtitle: "We offer support for:",
    points: [
      "Detox, digestion, liver & kidney health",
      "Diabetes, hypertension, heart & joint conditions",
      "Fertility, menopause, and hormonal balance",
      "Immune support, allergies, sleep, and stress",
      "Skin conditions, infections, vision, and more",
    ],
  },
];

const THERAPY_BENEFITS = [
  {
    title: "Fast & Lasting Results",
    desc: "Natural therapies help the body heal from the root, providing long-term wellness instead of temporary relief.",
  },
  {
    title: "Personalized Healing",
    desc: "Each therapy is tailored to your unique constitution, symptoms, lifestyle, and wellness goals — no one-size-fits-all.",
  },
  {
    title: "Strengthens Immunity",
    desc: "Our detox and nutritional therapies cleanse the body and boost the immune system, reducing vulnerability to disease.",
  },
  {
    title: "Supports Hormonal & Emotional Balance",
    desc: "Mind-body therapies like herbal massage, guided breathing, and dietary regulation help stabilize mood, reduce stress, and balance hormones.",
  },
  {
    title: "Treats the Root Cause",
    desc: "We don't suppress symptoms. Our therapies address the underlying imbalances — restoring your body’s natural healing rhythm.",
  },
  {
    title: "Improves Energy & Sleep",
    desc: "Many clients experience increased vitality, mental clarity, and better sleep within days of beginning therapy.",
  },
  {
    title: "Promotes Total Body Wellness",
    desc: "Natural therapies support not just physical recovery, but emotional peace, mental clarity, spiritual grounding, and preventive health.",
  },
  {
    title: "No Side Effects",
    desc: "Unlike synthetic drugs, our plant-based treatments are gentle on the body and completely free from harmful chemicals or toxins.",
  },
];

const WHY_CHOOSE_US = [
  "We believe in healing that nurtures the whole person – body, mind, and spirit – using natural and organic methods that support your body’s own ability to heal.",
  "Our team of experienced health professionals, nutritionists, and wellness experts are dedicated to providing personalized care and tailored wellness plans to meet your unique needs.",
  "From detoxification and blood purification to managing chronic conditions like diabetes, stress, and hormonal imbalances, we offer a wide range of specialized natural treatments and therapies.",
  "We use only the highest quality organic products and supplements that are safe, effective, and sustainably sourced to ensure the best outcomes for your health.",
  "We are more than a wellness centre — we’re a community committed to supporting your healthy lifestyle with ongoing education, workshops, and wellness events.",
  "At Nature Vital, we focus on prevention and proactive health management to help you avoid illness and live your healthiest, most vibrant life.",
];

export default function WhatWeOfferPage() {
  const [openAccordion, setOpenAccordion] = useState<number>(1);

  const toggleAccordion = (id: number) => {
    setOpenAccordion(openAccordion === id ? 0 : id);
  };

  return (
    <div className="bg-white">
      {/* Intro Statement Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-6">
          <span className="font-serif italic text-2xl sm:text-3xl text-[#9ea85b] block">
            What We Offer
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b3d1d] tracking-tight leading-tight">
            Natural Healing.
            <br />
            Personalized Care. Proven Results &amp; Side-Effect-Free
          </h2>

          <div className="pt-2 space-y-4 max-w-3xl mx-auto">
            <p className="text-xl sm:text-2xl text-[#0b3d1d] font-normal">
              At{" "}
              <span className="font-serif italic text-[#9ea85b] font-bold text-2xl sm:text-3xl">
                Nature Vital Wellness Centre
              </span>
              ,
            </p>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed max-w-3xl mx-auto font-normal">
              what we offer is more than treatment &ndash; it’s a natural path to total wellness. From detox to traditional therapies, every solution is crafted to support your body’s ability to heal itself &mdash; gently, effectively, and without side effects.
            </p>
          </div>
        </div>
      </section>

      {/* 3. "What makes us different" Accordion Section */}
      <section className="py-16 sm:py-20 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
            <span className="font-serif italic text-2xl text-[#9ea85b] block">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b3d1d] tracking-tight">
              What makes us different
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left Column: 100% Natural Text & Clean Produce Image */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center text-center space-y-6">
              <span className="font-serif italic text-6xl sm:text-7xl text-[#9ea85b] font-normal leading-none block select-none">
                100%
                <br />
                Natural
              </span>

              <div className="relative w-full max-w-sm aspect-4/3 overflow-hidden">
                <Image
                  src="/images/fresh_fruits.png"
                  alt="100% Natural Fresh Alkaline Produce"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            {/* Right Column: Clean Accordion */}
            <div className="lg:col-span-7 space-y-3">
              {ACCORDION_ITEMS.map((item) => {
                const isOpen = openAccordion === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-gray-200 overflow-hidden bg-white"
                  >
                    {/* Header */}
                    <button
                      onClick={() => toggleAccordion(item.id)}
                      className="w-full flex items-center justify-between p-5 text-left cursor-pointer gap-4 hover:bg-gray-50/50 transition-colors"
                    >
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors shrink-0 ${
                            isOpen
                              ? "bg-[#9ea85b] text-white"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {isOpen ? (
                            <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                          ) : (
                            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                          )}
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-[#0b3d1d]">
                          {item.title}
                        </h3>
                      </div>
                    </button>

                    {/* Body */}
                    {isOpen && (
                      <div className="px-6 pb-6 pt-1 sm:pl-16 space-y-3 border-t border-gray-100 text-xs sm:text-sm text-gray-700">
                        <p className="leading-relaxed">{item.desc}</p>
                        <div className="space-y-1.5 pt-1">
                          <span className="font-bold text-[#0b3d1d] block">
                            {item.subtitle}
                          </span>
                          <ul className="space-y-1.5 pl-4 list-disc marker:text-[#0b3d1d]">
                            {item.points.map((pt, pIdx) => (
                              <li key={pIdx} className="leading-relaxed">
                                {pt}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>


      {/* 5. Nature’s Answer to Total Wellness (with Serene Botanical Background) */}
      <section className="relative py-20 sm:py-28 overflow-hidden">
        {/* Background Image with Clean Soft Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/therapy_bg.jpg"
            alt="Natural Botanical Wellness"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-white/85 sm:bg-white/80 backdrop-blur-[2px]" />
        </div>

        <div className="max-w-4xl mx-auto px-4 text-center space-y-8 relative z-10">
          <div className="space-y-2">
            <span className="font-serif italic text-2xl sm:text-3xl text-[#9ea85b] font-semibold block">
              Therapy
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b3d1d] tracking-tight">
              Nature’s Answer to Total Wellness
            </h2>
          </div>

          <div className="bg-white/75 backdrop-blur-sm p-8 sm:p-10 rounded-3xl border border-emerald-100/80 shadow-xs space-y-5 text-sm sm:text-base text-gray-800 leading-relaxed text-left sm:text-center max-w-3xl mx-auto">
            <p>
              At <strong>Nature Vital Centre</strong>, we offer more than treatment &mdash; <strong>we offer transformation</strong>. Our solutions are crafted to help your body heal itself using time-tested remedies drawn directly from nature. Unlike synthetic drugs that only mask symptoms and often introduce harmful side effects, our approach targets the root cause of illness &mdash; gently, safely, and holistically.
            </p>
            <p>
              We use a <strong>360&deg; healing model</strong> that blends traditional African, Ayurvedic, and Chinese medicine with modern diagnostic methods. Our treatments are not only <strong>fast and effective</strong>, but they are also <strong>100% natural and free from side effects</strong>. From the very first consultation to every herbal blend we prescribe, your care is fully personalized.
            </p>
            <p>
              Whether you’re facing a chronic condition, fertility challenges, stress, hormonal imbalances, digestive disorders, or lifestyle diseases like diabetes and high blood pressure &mdash; <strong>we provide real healing, not quick fixes</strong>.
            </p>
            <p className="font-bold text-[#0b3d1d] pt-2 border-t border-emerald-100/60">
              Each of our services is designed with one goal: to restore balance across your body, mind, and spirit, using nature as our only medicine.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Benefits Of Natural Therapy */}
      <section className="py-16 sm:py-20 bg-[#f8faf8] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="font-serif italic text-2xl text-[#9ea85b] block">
              You Are What You Eat
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b3d1d] tracking-tight">
              Benefits Of Natural Therapy
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {THERAPY_BENEFITS.map((benefit, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-xs space-y-3"
              >
                <h3 className="text-base font-bold text-[#0b3d1d]">
                  {benefit.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {benefit.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Choose Us? */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <span className="font-serif italic text-2xl text-[#9ea85b] block">
              Nature Vital
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0b3d1d] tracking-tight">
              Why Choose Us?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {WHY_CHOOSE_US.map((text, idx) => (
              <div
                key={idx}
                className="bg-[#f9fbf9] p-6 rounded-2xl border border-emerald-100/70 flex items-start gap-3.5"
              >
                <div className="w-6 h-6 rounded-full bg-emerald-100 text-[#0b3d1d] flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </div>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
