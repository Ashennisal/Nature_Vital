"use client";

import React, { useState, useEffect } from "react";
import { UserCheck, Sparkles, HeartPulse, ArrowRight } from "lucide-react";
import Link from "next/link";
import { ClientServices } from "@/lib/clientServices";

export default function WhoWeAreApproach() {
  const [regNo, setRegNo] = useState("PVT-KDS97JEY");

  useEffect(() => {
    try {
      const settings = ClientServices.getClinicSettings();
      if (settings?.registrationNumber) {
        setRegNo(settings.registrationNumber);
      }
    } catch {}

    const handleUpdate = () => {
      try {
        const settings = ClientServices.getClinicSettings();
        if (settings?.registrationNumber) {
          setRegNo(settings.registrationNumber);
        }
      } catch {}
    };

    window.addEventListener("naturevital_data_updated", handleUpdate);
    return () => window.removeEventListener("naturevital_data_updated", handleUpdate);
  }, []);

  return (
    <section className="py-14 bg-[#f8faf8] border-b border-emerald-100/60">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Who We Are? */}
          <div className="bg-white rounded-3xl p-8 border border-emerald-100/80 shadow-xs hover:shadow-md transition-all space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#eef5f0] text-[#0b3d1d] flex items-center justify-center font-black">
              <UserCheck className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-black text-[#0b3d1d]">
              Who We Are?
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              We are licensed, certified Natural Medicine Practitioners (<strong>Reg. No: {regNo}</strong>) in Kenya dedicated to holistic healing, non-invasive therapies, and natural vitality guided by Dr. Simon Kitusawa.
            </p>
            <Link
              href="/about-us"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b3d1d] hover:text-emerald-700 pt-2"
            >
              <span>Learn More About Our Team</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 2: What We Offer */}
          <div className="bg-white rounded-3xl p-8 border border-emerald-100/80 shadow-xs hover:shadow-md transition-all space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#eef5f0] text-[#0b3d1d] flex items-center justify-center font-black">
              <Sparkles className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-black text-[#0b3d1d]">
              What We Offer
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Over 72+ clinically-proven botanical remedies addressing Uterine Fibroids, High Blood Pressure, Diabetes, Neuropathy, Male Vitality, Stomach Ulcers, and Infertility without synthetic chemicals.
            </p>
            <Link
              href="/what-we-offer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b3d1d] hover:text-emerald-700 pt-2"
            >
              <span>Explore Holistic Treatments</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Card 3: Our Approach */}
          <div className="bg-white rounded-3xl p-8 border border-emerald-100/80 shadow-xs hover:shadow-md transition-all space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-[#eef5f0] text-[#0b3d1d] flex items-center justify-center font-black">
              <HeartPulse className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-black text-[#0b3d1d]">
              Our Approach
            </h3>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              We treat the human body as an interconnected divine biological system. We target root cellular causes through herbal formulas, systemic detoxification, and alkaline nutritional therapy.
            </p>
            <Link
              href="/conditions-we-treat"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b3d1d] hover:text-emerald-700 pt-2"
            >
              <span>View Treatment Philosophy</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
