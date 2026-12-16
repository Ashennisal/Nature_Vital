"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { INITIAL_CATEGORIES } from "@/lib/initialData";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CategoryGrid() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Targeted Natural Therapy</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#1b432a]">
              Conditions We Treat & Wellness Categories
            </h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 max-w-2xl">
              Explore specialized natural protocols designed to restore normal bodily functions and cellular harmony.
            </p>
          </div>
          <Link
            href="/conditions-we-treat"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-emerald-700 hover:text-emerald-800 transition-colors"
          >
            <span>View All Conditions</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {INITIAL_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/shop?category=${cat.slug}`}
              className="group relative bg-[#f8fbf9] hover:bg-emerald-50/50 rounded-2xl p-4 sm:p-5 border border-emerald-100/70 hover:border-emerald-300 transition-all duration-300 flex flex-col items-center text-center shadow-xs hover:shadow-md"
            >
              {/* Image Circle */}
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white shadow-xs p-2 mb-3 relative overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-contain p-2"
                />
              </div>

              {/* Title & Description */}
              <h3 className="text-xs sm:text-sm font-bold text-[#1b432a] group-hover:text-emerald-700 transition-colors line-clamp-2">
                {cat.name}
              </h3>
              <p className="text-[11px] text-gray-500 line-clamp-2 mt-1 hidden sm:block">
                {cat.description}
              </p>

              {/* Explore text */}
              <div className="mt-3 text-[10px] font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                <span>Explore Remedies</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
