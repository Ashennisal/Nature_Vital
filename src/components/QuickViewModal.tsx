"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { X, ShoppingBag, Heart, Star, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";

export default function QuickViewModal() {
  const { isQuickViewOpen, closeQuickView, quickViewProduct, addToCart, toggleWishlist, isInWishlist } = useCart();
  const [quantity, setQuantity] = useState(1);

  if (!isQuickViewOpen || !quickViewProduct) return null;

  const isWish = isInWishlist(quickViewProduct.id);

  const handleAddToCart = () => {
    addToCart(quickViewProduct, quantity);
    closeQuickView();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 my-6 sm:my-auto">
        {/* Close Button */}
        <button
          onClick={closeQuickView}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {/* Image */}
          <div className="relative aspect-square bg-gray-50 rounded-xl overflow-hidden p-4 flex items-center justify-center border border-gray-100">
            <Image
              src={quickViewProduct.image || "/images/bottles.png"}
              alt={quickViewProduct.name}
              fill
              className="object-contain p-4"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between space-y-4">
            <div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">
                {quickViewProduct.categoryName}
              </span>
              <h3 className="text-lg font-black text-[#1b432a] mt-1 leading-snug">
                {quickViewProduct.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-1.5 my-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(quickViewProduct.rating)
                          ? "fill-amber-400 text-amber-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-gray-500 font-medium">
                  {quickViewProduct.rating} ({quickViewProduct.reviewCount} customer reviews)
                </span>
              </div>

              {/* Organic Badge */}
              <div className="flex items-center gap-2 my-2.5">
                <span className="text-[11px] font-bold bg-emerald-100 text-emerald-900 px-2.5 py-0.5 rounded-full">
                  100% Pure Organic Formulation
                </span>
                <span className="text-[11px] font-bold bg-gray-100 text-gray-700 px-2.5 py-0.5 rounded-full">
                  In Stock
                </span>
              </div>

              {/* Subtitle / Description */}
              <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">
                {quickViewProduct.description}
              </p>

              {/* Key Benefits */}
              {quickViewProduct.benefits && quickViewProduct.benefits.length > 0 && (
                <div className="mt-3 space-y-1">
                  <span className="text-[11px] font-bold text-gray-700 uppercase">Key Benefits:</span>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {quickViewProduct.benefits.slice(0, 3).map((b, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-3">
                {/* Quantity */}
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="px-3 py-2 text-xs font-bold text-gray-800">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-2 text-xs font-bold text-gray-600 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>

                {/* Add to cart */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-lg text-xs flex items-center justify-center gap-2 shadow-sm transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add To Cart</span>
                </button>

                {/* Wishlist */}
                <button
                  onClick={() => toggleWishlist(quickViewProduct)}
                  className={`p-2.5 rounded-lg border flex items-center justify-center transition-colors ${
                    isWish
                      ? "bg-rose-50 border-rose-200 text-rose-600"
                      : "border-gray-300 text-gray-600 hover:text-emerald-700 hover:bg-emerald-50"
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-4 h-4 ${isWish ? "fill-rose-600" : ""}`} />
                </button>
              </div>

              {/* Full details link */}
              <Link
                href={`/shop/${quickViewProduct.slug}`}
                onClick={closeQuickView}
                className="inline-flex items-center justify-center w-full text-xs font-bold text-emerald-800 hover:text-emerald-950 py-1 gap-1"
              >
                <span>View Full Product Specification & Dosage</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
