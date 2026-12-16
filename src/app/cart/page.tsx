"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { Trash2, ArrowRight, ShieldCheck, ShoppingBag, ArrowLeft } from "lucide-react";

export default function CartPage() {
  const { cart, updateQuantity, removeFromCart, clearCart, cartTotal, cartCount } = useCart();

  const deliveryFee = cartTotal > 10000 ? 0 : 300;
  const finalTotal = cartTotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 bg-white">
        <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-4">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <h1 className="text-2xl font-black text-[#1b432a]">Your Shopping Cart is Empty</h1>
        <p className="text-xs text-gray-500 mt-2 mb-6 max-w-sm text-center">
          You haven&apos;t added any natural medicine remedies yet. Browse our tested formulations to restore your health.
        </p>
        <Link
          href="/shop"
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-8 rounded-xl text-xs flex items-center gap-2 shadow-md transition-all"
        >
          <span>Explore Natural Remedies Catalog</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#fcfdfc] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Title */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#1b432a]">
              Your Herbal Remedy Cart
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Review your selected remedies before proceeding to secure Kenya delivery
            </p>
          </div>
          <button
            onClick={clearCart}
            className="text-xs text-rose-600 hover:text-rose-800 font-bold flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" /> Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Cart Table */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
            <div className="hidden sm:grid grid-cols-12 gap-4 p-4 bg-[#f4f8f5] text-xs font-bold text-gray-700 uppercase border-b border-gray-200">
              <div className="col-span-8">Product / Remedy</div>
              <div className="col-span-4 text-center">Quantity</div>
            </div>

            <div className="divide-y divide-gray-100 p-4 sm:p-0">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-4 p-4 items-center"
                >
                  {/* Product Info */}
                  <div className="sm:col-span-8 flex items-center gap-4">
                    <div className="relative w-16 h-16 bg-gray-50 rounded-xl border border-emerald-100 overflow-hidden shrink-0 p-1">
                      <Image
                        src={item.image || "/images/bottles.png"}
                        alt={item.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-emerald-700 uppercase block">
                        {item.categoryName}
                      </span>
                      <Link
                        href={`/shop/${item.slug}`}
                        className="text-xs sm:text-sm font-bold text-gray-900 hover:text-emerald-700 transition-colors line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-[11px] text-rose-500 hover:text-rose-700 mt-1 flex items-center gap-1 sm:hidden font-medium"
                      >
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    </div>
                  </div>

                  {/* Quantity selector */}
                  <div className="sm:col-span-4 flex items-center justify-start sm:justify-end gap-3">
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-gray-50">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2.5 py-1 text-xs font-bold text-gray-600 hover:bg-gray-200"
                      >
                        -
                      </button>
                      <span className="px-3 py-1 text-xs font-bold text-gray-900">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2.5 py-1 text-xs font-bold text-gray-600 hover:bg-gray-200"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="hidden sm:block text-gray-400 hover:text-rose-600 p-1.5 rounded-lg hover:bg-rose-50"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
              <Link
                href="/shop"
                className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Continue Browsing Remedies
              </Link>
            </div>
          </div>

          {/* Right Summary */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs space-y-4">
              <h3 className="text-base font-black text-[#1b432a] border-b border-gray-100 pb-3">
                Remedy Request Summary
              </h3>

              <div className="space-y-2 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Selected Formulations</span>
                  <span className="font-bold text-gray-900">
                    {cartCount} item(s)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Prescription & Delivery</span>
                  <span className="font-bold text-emerald-700">
                    Kenya-wide Dispatch
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-3 flex justify-between items-baseline">
                <span className="text-sm font-bold text-gray-900">Dispatch Status</span>
                <span className="text-sm font-black text-[#1b432a] bg-emerald-50 px-2.5 py-1 rounded-md">
                  Ready for Order
                </span>
              </div>

              <Link
                href="/checkout"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all hover:scale-105"
              >
                <span>Proceed To Order Dispatch</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="pt-2 flex items-center gap-2 text-[11px] text-emerald-800 bg-emerald-50 p-2.5 rounded-lg">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Direct consultation & genuine herbal formulations</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
