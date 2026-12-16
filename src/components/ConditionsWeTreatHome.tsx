"use client";

import React from "react";
import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";

const GENERAL_CONDITIONS = [
  "Arthritis (Osteoarthritis and Rheumatoid Arthritis)",
  "Heart Diseases",
  "High Blood Pressure",
  "Diabetes",
  "Osteoporosis",
  "Cognitive Decline and Alzheimer's Disease",
  "Depression and Mood Disorders",
  "Chronic Fatigue",
  "Syndrome immune System Disorder",
];

const SPECIALIZED_CONDITIONS = [
  "Thyroid Disorders",
  "Gastrointestinal Disorders (IBS, IBD)",
  "Migraines",
  "Skin Conditions (Eczema, Psoriasis)",
  "Allergies",
  "Polycystic Ovary Syndrome (PCOS)",
  "Menopausal Symptoms",
  "Respiratory Disorders (Asthma, Bronchitis)",
  "Macular Degeneration",
  "Sleep Disorders (Insomnia)",
  "Fertility issues",
  "All types of infections",
];

export default function ConditionsWeTreatHome() {
  const { openConsultationModal } = useCart();

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-serif italic text-lg text-[#9ea85b] font-semibold block mb-1">
            Why Choose Us?
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#0b3d1d] tracking-tight">
            Health Conditions We Treat
          </h2>
          <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
            At Nature Vital Wellness Center, we support your healing journey with safe, natural solutions for a wide range of health concerns.
          </p>
        </div>

        {/* 2 Big Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* General Conditions */}
          <div className="bg-[#f8faf8] p-8 rounded-3xl border border-emerald-100 shadow-xs space-y-4">
            <h3 className="text-xl font-black text-[#0b3d1d] border-b border-emerald-200/60 pb-3">
              General Conditions
            </h3>
            <div className="space-y-3 pt-1">
              {GENERAL_CONDITIONS.map((cond, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-gray-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{cond}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Specialized Conditions */}
          <div className="bg-[#f8faf8] p-8 rounded-3xl border border-emerald-100 shadow-xs space-y-4">
            <h3 className="text-xl font-black text-[#0b3d1d] border-b border-emerald-200/60 pb-3">
              Specialized Conditions
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {SPECIALIZED_CONDITIONS.map((cond, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm text-gray-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{cond}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={openConsultationModal}
            className="bg-[#0b3d1d] hover:bg-emerald-900 text-white font-bold py-3.5 px-8 rounded-xl text-xs sm:text-sm shadow-md transition-all hover:scale-105 inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Book Consultation for Your Condition</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
