"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { X, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from "lucide-react";

export default function CartDrawer() {
  const { isCartOpen, closeCart, cart, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex justify-end animate-fadeIn">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
      />

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col z-10">
        {/* Header */}
        <div className="p-4 bg-[#1b432a] text-white flex items-center justify-between border-b border-emerald-800">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-300" />
            <h3 className="font-bold text-sm tracking-wide">
              Your Natural Remedy Cart ({cartCount})
            </h3>
          </div>
          <button
            onClick={closeCart}
            className="p-1 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery / Info Notice */}
        <div className="bg-emerald-50 px-4 py-2 text-[11px] text-emerald-800 border-b border-emerald-100 flex items-center gap-1.5 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Same-day Nairobi delivery & 24hr Kenya-wide dispatch available.</span>
        </div>

        {/* Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="text-sm font-bold text-gray-800">Your cart is empty</p>
              <p className="text-xs text-gray-500 max-w-xs mx-auto">
                Explore our 72+ certified herbal remedies and begin your healing journey today.
              </p>
              <button
                onClick={closeCart}
                className="mt-2 inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-5 rounded-lg text-xs transition-colors"
              >
                Browse Remedies
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 bg-white shadow-2xs hover:border-emerald-200 transition-colors"
              >
                {/* Thumbnail */}
                <div className="relative w-14 h-14 bg-gray-50 rounded-lg shrink-0 overflow-hidden p-1 border border-gray-100">
                  <Image
                    src={item.image || "/images/bottles.png"}
                    alt={item.name}
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-gray-900 line-clamp-1">
                    {item.name}
                  </h4>
                  <div className="text-[11px] font-bold text-emerald-800 mt-0.5">
                    100% Organic Formulation
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-gray-50">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2 py-0.5 text-xs text-gray-600 hover:bg-gray-200 font-bold"
                      >
                        -
                      </button>
                      <span className="px-2 py-0.5 text-xs font-bold text-gray-800">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2 py-0.5 text-xs text-gray-600 hover:bg-gray-200 font-bold"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-rose-600 p-1 transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Qty pill */}
                <div className="text-right text-xs font-bold text-emerald-900 bg-emerald-50 px-2 py-1 rounded-lg">
                  {item.quantity} {item.quantity === 1 ? "pack" : "packs"}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer with Checkout / WhatsApp Order */}
        {cart.length > 0 && (
          <div className="p-4 bg-gray-50 border-t border-gray-200 space-y-3">
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>Total Remedy Items</span>
              <span className="font-bold text-gray-900 text-sm">
                {cartCount} items
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-600">
              <span>Delivery Status</span>
              <span className="font-medium text-emerald-700">Same-Day Dispatch in Kenya</span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <Link
                href="/cart"
                onClick={closeCart}
                className="w-full bg-white hover:bg-gray-100 text-gray-800 font-bold py-2.5 px-3 rounded-xl text-xs border border-gray-300 text-center transition-colors"
              >
                View Remedy List
              </Link>
              <Link
                href="/checkout"
                onClick={closeCart}
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-2.5 px-3 rounded-xl text-xs text-center flex items-center justify-center gap-1 shadow-md transition-colors"
              >
                <span>Dispatch Order</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
