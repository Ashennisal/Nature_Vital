"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ProductType } from "@/lib/initialData";
import { useCart } from "@/context/CartContext";
import {
  Heart,
  Eye,
  ShoppingBag,
  Star,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

interface ProductCardProps {
  product: ProductType;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist, openQuickView } = useCart();
  const isWish = isInWishlist(product.id);

  return (
    <div className="group relative bg-white rounded-xl border border-gray-100 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden p-3.5 sm:p-4">
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
        {product.isBestSeller && (
          <span className="bg-amber-500 text-slate-950 font-extrabold text-[10px] uppercase px-2 py-0.5 rounded-sm tracking-wider shadow-xs">
            Best Seller
          </span>
        )}
        {product.isFeatured && !product.isBestSeller && (
          <span className="bg-emerald-600 text-white font-bold text-[10px] uppercase px-2 py-0.5 rounded-sm tracking-wider shadow-xs">
            Featured
          </span>
        )}
      </div>

      {/* Floating Action Buttons */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-1.5 opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => toggleWishlist(product)}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors shadow-xs ${
            isWish
              ? "bg-rose-50 text-rose-600 border border-rose-200"
              : "bg-white text-gray-600 hover:text-emerald-700 hover:bg-emerald-50 border border-gray-100"
          }`}
          title={isWish ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart className={`w-4 h-4 ${isWish ? "fill-rose-600" : ""}`} />
        </button>
        <button
          onClick={() => openQuickView(product)}
          className="w-8 h-8 rounded-full bg-white text-gray-600 hover:text-emerald-700 hover:bg-emerald-50 border border-gray-100 flex items-center justify-center shadow-xs transition-colors"
          title="Quick View"
        >
          <Eye className="w-4 h-4" />
        </button>
      </div>

      {/* Product Image */}
      <div className="relative w-full aspect-square bg-gray-50 rounded-lg overflow-hidden mb-3 flex items-center justify-center p-2">
        <Link href={`/shop/${product.slug}`} className="w-full h-full relative block">
          <Image
            src={product.image || "/images/bottles.png"}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
      </div>

      {/* Product Details */}
      <div className="flex flex-col flex-1">
        {/* Category */}
        <span className="text-[11px] font-semibold text-emerald-700 uppercase tracking-wider mb-1 line-clamp-1">
          {product.categoryName}
        </span>

        {/* Title */}
        <Link
          href={`/shop/${product.slug}`}
          className="text-sm font-bold text-gray-900 group-hover:text-emerald-700 transition-colors line-clamp-2 mb-1.5 leading-snug"
        >
          {product.name}
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-3 h-3 ${
                  i < Math.floor(product.rating)
                    ? "fill-amber-400 text-amber-400"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-[11px] text-gray-500">({product.reviewCount})</span>
        </div>

        {/* Subtitle / Key benefit */}
        {product.subtitle && (
          <p className="text-[11px] text-gray-500 line-clamp-2 mb-3 leading-normal">
            {product.subtitle}
          </p>
        )}

        {/* Stock & Natural Remedy Badge */}
        <div className="mt-auto pt-2 border-t border-gray-100 flex items-center justify-between gap-2">
          <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">
            100% Organic
          </span>

          <div className="flex items-center text-[11px] font-medium text-emerald-700">
            <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> In Stock
          </div>
        </div>

        {/* View / Inquire Button */}
        <Link
          href={`/shop/${product.slug}`}
          className="mt-3 w-full bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold py-2 px-3 rounded-lg text-xs flex items-center justify-center gap-1.5 shadow-xs hover:shadow transition-all cursor-pointer text-center"
        >
          <Eye className="w-3.5 h-3.5 text-amber-300" />
          <span>View Remedy & Consult</span>
        </Link>
      </div>
    </div>
  );
}
