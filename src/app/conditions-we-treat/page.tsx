"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { INITIAL_CATEGORIES, INITIAL_PRODUCTS, CategoryType, ProductType } from "@/lib/initialData";
import { ClientServices } from "@/lib/clientServices";
import { ArrowRight, CheckCircle2, Sparkles, Calendar } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function ConditionsWeTreatPage() {
  const { openConsultationModal } = useCart();
  const [categories, setCategories] = useState<CategoryType[]>(INITIAL_CATEGORIES);
  const [products, setProducts] = useState<ProductType[]>(INITIAL_PRODUCTS);

  useEffect(() => {
    const loadData = () => {
      try {
        const c = ClientServices.getCategories();
        if (c && c.length > 0) setCategories(c);
        const p = ClientServices.getProducts();
        if (p && p.length > 0) setProducts(p);
      } catch {}
    };

    loadData();
    window.addEventListener("naturevital_data_updated", loadData);
    return () => window.removeEventListener("naturevital_data_updated", loadData);
  }, []);

  return (
    <div className="bg-[#fcfdfc] py-12">
      <div className="max-w-7xl mx-auto px-4 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Root Cause Botanical Therapeutics</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#1b432a]">
            Conditions We Treat at Nature Vital Wellness Centre
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Our certified natural medicine clinic specializes in resolving chronic, inflammatory, and degenerative health disorders through individualized herbal therapies.
          </p>
        </div>

        {/* Categories / Conditions Detailed List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category) => {
            const relatedProds = products.filter((p) => p.categorySlug === category.slug);

            return (
              <div
                key={category.slug}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-gray-200 shadow-xs hover:border-emerald-300 transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative w-16 h-16 bg-emerald-50 rounded-2xl overflow-hidden shrink-0 p-2 border border-emerald-100 flex items-center justify-center">
                      <Image
                        src={category.image}
                        alt={category.name}
                        fill
                        className="object-contain p-2"
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-black text-[#1b432a]">
                        {category.name}
                      </h3>
                      <span className="text-[11px] text-emerald-700 font-bold uppercase tracking-wide">
                        {relatedProds.length} Botanical Formulations
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed mb-4">
                    {category.description}
                  </p>

                  {/* List of prominent products in this category */}
                  <div className="space-y-1.5 border-t border-gray-100 pt-3">
                    <span className="text-[11px] font-bold text-gray-700 uppercase">Featured Remedies:</span>
                    {relatedProds.slice(0, 3).map((p) => (
                      <div key={p.id} className="flex items-center justify-between text-xs py-1">
                        <Link href={`/shop/${p.slug}`} className="text-emerald-800 hover:text-emerald-950 font-medium truncate max-w-[200px]">
                          • {p.name}
                        </Link>
                        <span className="font-bold text-emerald-700 text-[11px] bg-emerald-50 px-2 py-0.5 rounded">In Stock</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-3">
                  <Link
                    href={`/shop?category=${category.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800"
                  >
                    <span>View Category Remedies</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    onClick={openConsultationModal}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] py-1.5 px-3.5 rounded-lg transition-colors cursor-pointer"
                  >
                    Book Consultation
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner */}
        <div className="bg-[#1b432a] text-white p-8 rounded-3xl text-center space-y-4">
          <h2 className="text-xl sm:text-2xl font-black">
            Don&apos;t see your specific health condition listed?
          </h2>
          <p className="text-xs text-gray-200 max-w-xl mx-auto">
            We formulate customized natural herbal blends tailored to individual diagnostics. Speak directly with Dr. Simon Kitusawa today.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={openConsultationModal}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold py-2.5 px-6 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Calendar className="w-4 h-4" /> Book Consultation
            </button>
            <button
              onClick={openConsultationModal}
              className="bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-bold py-2.5 px-6 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-md"
            >
              WhatsApp Support Lines
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
