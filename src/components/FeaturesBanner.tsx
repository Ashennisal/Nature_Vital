import React from "react";
import { ShieldCheck, Truck, UserCheck, HeartPulse } from "lucide-react";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "100% Certified Organic",
    desc: "Strictly pure botanical herbs without synthetic chemicals or fillers.",
  },
  {
    icon: UserCheck,
    title: "Registered Practitioners",
    desc: "Licensed Natural Medicine Clinic (Reg. No: PVT-KDS97JEY) with Dr. Kitusawa.",
  },
  {
    icon: Truck,
    title: "Nationwide Kenya Delivery",
    desc: "Same day dispatch in Nairobi & 24hr delivery countrywide via courier.",
  },
  {
    icon: HeartPulse,
    title: "Expert Consultations",
    desc: "Personalized herbal protocols and nutritional root-cause healing.",
  },
];

export default function FeaturesBanner() {
  return (
    <div className="w-full bg-[#f4f9f5] border-y border-emerald-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-start gap-4 p-4 rounded-xl bg-white border border-emerald-50 shadow-xs hover:border-emerald-200 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-100/70 text-emerald-800 flex items-center justify-center shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#1b432a] mb-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
