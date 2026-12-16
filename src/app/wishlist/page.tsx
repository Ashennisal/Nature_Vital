"use client";

import React from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { useCart } from "@/context/CartContext";
import { Heart, ArrowRight } from "lucide-react";

export default function WishlistPage() {
  const { wishlist } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 bg-white text-center">
        <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mb-4">
          <Heart className="w-8 h-8" />
        </div>
        <h1 className="text-2xl font-black text-[#1b432a]">Your Wishlist is Empty</h1>
        <p className="text-xs text-gray-500 mt-2 mb-6 max-w-sm">
          You haven&apos;t saved any natural remedies to your wishlist yet.
        </p>
        <Link
          href="/shop"
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-6 rounded-xl text-xs flex items-center gap-2 shadow-sm transition-all"
        >
          <span>Explore Natural Remedies</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#fcfdfc] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-black text-[#1b432a]">
            My Saved Remedies ({wishlist.length})
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Easily move your saved herbal products into your shopping cart
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {wishlist.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
