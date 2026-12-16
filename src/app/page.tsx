"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import PhilosophySection from "@/components/PhilosophySection";
import SacredScriptureSection from "@/components/SacredScriptureSection";
import WhoWeAreApproach from "@/components/WhoWeAreApproach";
import OurServicesSection from "@/components/OurServicesSection";
import ConditionsWeTreatHome from "@/components/ConditionsWeTreatHome";
import HowItWorksSteps from "@/components/HowItWorksSteps";
import LocateCentresHome from "@/components/LocateCentresHome";
import ProductCard from "@/components/ProductCard";
import TestimonialSlider from "@/components/TestimonialSlider";
import { INITIAL_PRODUCTS, ProductType } from "@/lib/initialData";
import { ClientServices } from "@/lib/clientServices";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";

export default function HomePage() {
  const [products, setProducts] = useState<ProductType[]>(INITIAL_PRODUCTS);
  const [activeTab, setActiveTab] = useState<"all" | "featured" | "bestseller">("all");
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const loadProducts = () => {
      try {
        const list = ClientServices.getProducts();
        if (list && list.length > 0) {
          setProducts(list);
        }
      } catch {}
    };

    loadProducts();
    window.addEventListener("naturevital_data_updated", loadProducts);
    return () => window.removeEventListener("naturevital_data_updated", loadProducts);
  }, []);

  // Reset expansion when tab changes
  useEffect(() => {
    setIsExpanded(false);
  }, [activeTab]);

  const displayedProducts = products.filter((p) => {
    if (activeTab === "featured") return p.isFeatured;
    if (activeTab === "bestseller") return p.isBestSeller;
    return true;
  });

  const INITIAL_LIMIT = 8;
  const visibleProducts = isExpanded ? displayedProducts : displayedProducts.slice(0, INITIAL_LIMIT);
  const hasMore = displayedProducts.length > INITIAL_LIMIT;

  return (
    <div className="space-y-0 bg-white">
      {/* 1. The Essence of Our Healing Philosophy (Exact first section on live website) */}
      <PhilosophySection />

      {/* 2. Sacred Scriptures & Foundation Section (Quran / Genesis + Dr. Simon Kitusawa Portrait) */}
      <SacredScriptureSection />

      {/* 3. Who We Are? / What We Offer / Our Approach (3 Cards) */}
      <WhoWeAreApproach />

      {/* 4. Our Services (Free Consultation, Detox, Mind-Body, Alternative Medicine) */}
      <OurServicesSection />

      {/* 5. Health Conditions We Treat (General & Specialized) */}
      <ConditionsWeTreatHome />

      {/* 6. Only At Nature Vital Center — Wellness, One Remedy at a Time (Remedy Section) */}
      <section className="py-16 bg-white border-t border-emerald-100/60">
        <div className="max-w-7xl mx-auto px-4">
          {/* Section Heading & Tabs */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 border-b border-gray-100 pb-4">
            <div>
              <span className="font-serif italic text-lg text-[#9ea85b] font-semibold block mb-1">
                Only At Nature Vital Center
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#0b3d1d] tracking-tight">
                Wellness, One Remedy at a Time
              </h2>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 bg-[#f4f7f4] p-1.5 rounded-2xl border border-gray-200">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "all"
                    ? "bg-[#0b3d1d] text-white shadow-xs"
                    : "text-gray-600 hover:text-emerald-800"
                }`}
              >
                All Remedies ({products.length})
              </button>
              <button
                onClick={() => setActiveTab("bestseller")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "bestseller"
                    ? "bg-[#0b3d1d] text-white shadow-xs"
                    : "text-gray-600 hover:text-emerald-800"
                }`}
              >
                Best Sellers
              </button>
              <button
                onClick={() => setActiveTab("featured")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "featured"
                    ? "bg-[#0b3d1d] text-white shadow-xs"
                    : "text-gray-600 hover:text-emerald-800"
                }`}
              >
                Featured
              </button>
            </div>
          </div>

          {/* Product Grid (Initial 8 Remedies with Collapse/Expand) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Action Buttons: Expand/Collapse & Full Catalog */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            {hasMore && (
              <button
                type="button"
                onClick={() => setIsExpanded(!isExpanded)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold py-3 px-7 rounded-xl text-xs sm:text-sm shadow-md transition-all cursor-pointer hover:scale-102"
              >
                <span>
                  {isExpanded
                    ? "Collapse Remedies"
                    : `Explore All ${displayedProducts.length} Remedies`}
                </span>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 text-amber-300" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-amber-300" />
                )}
              </button>
            )}

            <Link
              href="/shop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-[#0b3d1d] border border-emerald-200/80 font-bold py-3 px-6 rounded-xl text-xs sm:text-sm transition-all"
            >
              <span>Browse Full Shop & Categories</span>
              <ArrowRight className="w-4 h-4 text-emerald-700" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. How Nature Vital Healing Works (3 Steps to Natural Recovery — Positioned After Remedies) */}
      <HowItWorksSteps />

      {/* 8. Locate Our Centres (Main Centre Info & Booking) */}
      <LocateCentresHome />

      {/* 9. Patient Testimonials */}
      <TestimonialSlider />
    </div>
  );
}
