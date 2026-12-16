"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, ProductType, CategoryType } from "@/lib/initialData";
import { ClientServices } from "@/lib/clientServices";
import { Filter, SlidersHorizontal, Search, Sparkles, Check } from "lucide-react";

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialSearch = searchParams.get("search") || "";

  const [products, setProducts] = useState<ProductType[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<CategoryType[]>(INITIAL_CATEGORIES);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [sortBy, setSortBy] = useState<"featured" | "rating" | "name">("featured");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    const loadData = () => {
      try {
        const p = ClientServices.getProducts();
        if (p && p.length > 0) setProducts(p);
        const c = ClientServices.getCategories();
        if (c && c.length > 0) setCategories(c);
      } catch {}
    };

    loadData();
    window.addEventListener("naturevital_data_updated", loadData);
    return () => window.removeEventListener("naturevital_data_updated", loadData);
  }, []);

  useEffect(() => {
    if (searchParams.get("category")) {
      setSelectedCategory(searchParams.get("category")!);
    }
    if (searchParams.get("search")) {
      setSearchQuery(searchParams.get("search")!);
    }
  }, [searchParams]);

  // Filter and Sort Products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category filter
      if (selectedCategory !== "all" && product.categorySlug !== selectedCategory) {
        return false;
      }
      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = product.name.toLowerCase().includes(q);
        const matchDesc = product.description.toLowerCase().includes(q);
        const matchSub = product.subtitle?.toLowerCase().includes(q);
        const matchCat = product.categoryName.toLowerCase().includes(q);
        if (!matchName && !matchDesc && !matchSub && !matchCat) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "rating") return b.rating - a.rating;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="bg-[#fcfdfc] min-h-screen py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-[#1b432a]">
                All Natural Herbal Remedies & Formulations
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 mt-1">
                Showing {filteredProducts.length} certified organic remedies available for delivery across Kenya
              </p>
            </div>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden flex items-center justify-center gap-2 bg-emerald-600 text-white text-xs font-bold py-2.5 px-4 rounded-lg shadow-xs cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filter Categories</span>
            </button>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sidebar Filter */}
          <aside
            className={`lg:col-span-3 space-y-6 bg-white p-5 rounded-2xl border border-gray-200 shadow-xs lg:block ${
              mobileFilterOpen ? "block mb-6" : "hidden"
            }`}
          >
            {/* Search within store */}
            <div>
              <h3 className="text-xs font-bold uppercase text-gray-800 tracking-wider mb-2">
                Search Remedies
              </h3>
              <div className="relative">
                <input
                  type="text"
                  placeholder="e.g. Fibroids, Diabetes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs text-gray-900 bg-white placeholder:text-gray-400 font-medium pl-3 pr-8 py-2.5 border border-gray-300 rounded-lg outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-2xs"
                />
                <Search className="w-4 h-4 text-gray-500 absolute right-2.5 top-3" />
              </div>
            </div>

            {/* Categories */}
            <div>
              <h3 className="text-xs font-bold uppercase text-gray-800 tracking-wider mb-3">
                Health Categories
              </h3>
              <div className="space-y-1">
                <button
                  onClick={() => setSelectedCategory("all")}
                  className={`w-full text-left text-xs px-3 py-2 rounded-lg flex items-center justify-between transition-colors ${
                    selectedCategory === "all"
                      ? "bg-emerald-50 text-emerald-800 font-bold border-l-4 border-emerald-600"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <span>All Categories</span>
                  <span className="text-[10px] text-gray-400">({products.length})</span>
                </button>
                {categories.map((cat) => {
                  const count = products.filter((p) => p.categorySlug === cat.slug).length;
                  const isSelected = selectedCategory === cat.slug;
                  return (
                    <button
                      key={cat.slug}
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`w-full text-left text-xs px-3 py-2 rounded-lg flex items-center justify-between transition-colors ${
                        isSelected
                          ? "bg-emerald-50 text-emerald-800 font-bold border-l-4 border-emerald-600"
                          : "text-gray-600 hover:bg-gray-50"
                      }`}
                    >
                      <span className="line-clamp-1">{cat.name}</span>
                      <span className="text-[10px] text-gray-400">({count})</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Reset Filters */}
            {(selectedCategory !== "all" || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
                className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Clear All Filters
              </button>
            )}
          </aside>

          {/* Right Product Grid */}
          <main className="lg:col-span-9 space-y-6">
            {/* Sort & Count Bar */}
            <div className="bg-white p-3.5 rounded-xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="text-gray-600 font-medium">
                Found <strong className="text-gray-900 font-bold">{filteredProducts.length}</strong> remedies
                {selectedCategory !== "all" && (
                  <span> in <strong className="text-emerald-700">{INITIAL_CATEGORIES.find(c => c.slug === selectedCategory)?.name}</strong></span>
                )}
              </div>

              {/* Sort By Dropdown */}
              <div className="flex items-center gap-2">
                <label htmlFor="shop-sort" className="text-gray-700 font-semibold">Sort By:</label>
                <select
                  id="shop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-white text-gray-900 border border-gray-300 rounded-lg px-3 py-1.5 text-xs outline-none font-semibold cursor-pointer focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 shadow-2xs"
                >
                  <option value="featured" className="text-gray-900 bg-white">Featured & Recommended</option>
                  <option value="rating" className="text-gray-900 bg-white">Highest Rated</option>
                  <option value="name" className="text-gray-900 bg-white">Alphabetical (A-Z)</option>
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center space-y-3 border border-gray-200">
                <p className="text-base font-bold text-gray-800">No remedies found matching your criteria.</p>
                <p className="text-xs text-gray-500">Try adjusting your search terms or clearing selected category filters.</p>
                <button
                  onClick={() => {
                    setSelectedCategory("all");
                    setSearchQuery("");
                  }}
                  className="mt-2 inline-block bg-emerald-600 text-white font-bold text-xs py-2 px-5 rounded-lg cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-sm font-bold text-emerald-800">Loading catalog...</div>}>
      <ShopContent />
    </Suspense>
  );
}
