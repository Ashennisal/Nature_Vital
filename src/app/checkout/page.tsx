"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  Phone,
  MapPin,
  ArrowRight,
  AlertCircle,
  Truck,
} from "lucide-react";
import { ClientServices } from "@/lib/clientServices";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart } = useCart();

  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    deliveryAddress: "",
    city: "Nairobi",
    paymentMethod: "M-PESA",
    mpesaReceipt: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState<any>(null);
  const [error, setError] = useState("");

  const deliveryFee = cartTotal > 10000 ? 0 : 300;
  const grandTotal = cartTotal + deliveryFee;

  if (cart.length === 0 && !orderSuccess) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-xl font-bold text-gray-800">Your cart is currently empty</h2>
        <p className="text-xs text-gray-500 mt-1 mb-4">Please add remedies to your cart before proceeding to checkout.</p>
        <Link href="/shop" className="bg-emerald-600 text-white font-bold text-xs py-2.5 px-6 rounded-lg">
          Return to Shop
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const orderItems = cart.map((item) => ({
        id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
        productId: item.id,
        productName: item.name,
        quantity: item.quantity,
        unitPrice: item.price,
        totalPrice: item.price * item.quantity,
      }));

      const newOrder = ClientServices.createOrder({
        customerName: formData.customerName,
        customerPhone: formData.customerPhone,
        customerEmail: formData.customerEmail,
        deliveryAddress: formData.deliveryAddress,
        city: formData.city,
        paymentMethod: formData.paymentMethod,
        paymentStatus: formData.paymentMethod === "M-PESA" && formData.mpesaReceipt ? "PAID" : "PENDING",
        mpesaReceipt: formData.mpesaReceipt,
        totalAmount: grandTotal,
        subtotal: cartTotal,
        deliveryFee: deliveryFee,
        notes: formData.notes,
        items: orderItems,
      });

      setOrderSuccess(newOrder);
      clearCart();
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (orderSuccess) {
    return (
      <div className="min-h-[70vh] bg-[#fcfdfc] py-12 px-4 flex items-center justify-center">
        <div className="max-w-lg w-full bg-white rounded-3xl p-8 border border-emerald-100 shadow-2xl text-center space-y-5">
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <span className="inline-block bg-emerald-100 text-emerald-900 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
            Order Confirmed: {orderSuccess.orderNumber}
          </span>

          <h1 className="text-2xl font-black text-[#1b432a]">
            Thank You for Choosing Nature Vital!
          </h1>

          <p className="text-xs text-gray-600 leading-relaxed">
            Your order has been received by Dr. Simon Kitusawa&apos;s dispensary team. We will call/WhatsApp <strong>{orderSuccess.customerPhone}</strong> to confirm dispatch to <strong>{orderSuccess.deliveryAddress}, {orderSuccess.city}</strong>.
          </p>

          <div className="bg-[#f8fbf9] p-4 rounded-xl border border-emerald-100 text-xs text-left space-y-2">
            <div className="flex justify-between text-gray-600">
              <span>Order Number:</span>
              <strong className="text-gray-900">{orderSuccess.orderNumber}</strong>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Remedies Count:</span>
              <strong className="text-gray-900">{orderSuccess.items?.length || 0} formulation(s)</strong>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Delivery Method:</span>
              <strong className="text-emerald-800 font-bold">{orderSuccess.city} Dispatch</strong>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={`https://wa.me/254757590590?text=${encodeURIComponent(
                `Hello Nature Vital Clinic, I have placed remedy order #${orderSuccess.orderNumber} for ${orderSuccess.customerName}. Please confirm dispatch to ${orderSuccess.deliveryAddress}, ${orderSuccess.city}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-bold py-2.5 px-5 rounded-xl text-xs flex items-center justify-center gap-2"
            >
              <span>Confirm Order on WhatsApp</span>
            </a>

            <Link
              href="/shop"
              className="bg-[#1b432a] text-white font-bold py-2.5 px-5 rounded-xl text-xs flex items-center justify-center"
            >
              Back To Remedies
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#fcfdfc] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-black text-[#1b432a]">
            Checkout & Kenya Dispatch
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Complete your delivery details to receive your certified natural remedies
          </p>
        </div>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Customer Info & Payment */}
          <div className="lg:col-span-7 space-y-6">
            {/* Contact Details */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-base font-black text-[#1b432a] border-b border-gray-100 pb-2">
                1. Delivery & Contact Details
              </h2>

              {error && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Samuel Karanja"
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Phone (WhatsApp Active) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 0712 345 678"
                    value={formData.customerPhone}
                    onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="e.g. samuel@gmail.com"
                    value={formData.customerEmail}
                    onChange={(e) => setFormData({ ...formData, customerEmail: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Town / County in Kenya *
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full text-xs px-3.5 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  >
                    <option value="Nairobi">Nairobi (Same Day)</option>
                    <option value="Mombasa">Mombasa</option>
                    <option value="Kisumu">Kisumu</option>
                    <option value="Nakuru">Nakuru</option>
                    <option value="Eldoret">Eldoret</option>
                    <option value="Thika">Thika / Kiambu</option>
                    <option value="Machakos">Machakos</option>
                    <option value="Nyeri">Nyeri</option>
                    <option value="Meru">Meru</option>
                    <option value="Kakamega">Kakamega</option>
                    <option value="Other County">Other County in Kenya</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Specific Street / Estate / Building Address *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Westlands, Mpaka Road, Plaza House Apt 302"
                  value={formData.deliveryAddress}
                  onChange={(e) => setFormData({ ...formData, deliveryAddress: e.target.value })}
                  className="w-full text-xs px-3.5 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Order Delivery Notes
                </label>
                <textarea
                  rows={2}
                  placeholder="Any special instructions or preferred delivery time..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full text-xs px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4">
              <h2 className="text-base font-black text-[#1b432a] border-b border-gray-100 pb-2">
                2. Select Payment Method
              </h2>

              <div className="space-y-3">
                {/* M-PESA Option */}
                <label
                  className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                    formData.paymentMethod === "M-PESA"
                      ? "border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-600"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="M-PESA"
                    checked={formData.paymentMethod === "M-PESA"}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                    className="mt-1 accent-emerald-600"
                  />
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-gray-900">M-PESA (Instant Till / Paybill)</span>
                      <span className="bg-emerald-600 text-white font-black text-[10px] px-2 py-0.5 rounded">
                        RECOMMENDED
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-600">
                      Send payment to Nature Vital Clinic <strong>Buy Goods Till: 987654</strong> or <strong>Paybill: 522522</strong>.
                    </p>

                    {formData.paymentMethod === "M-PESA" && (
                      <div className="pt-2">
                        <label className="block text-[11px] font-bold text-gray-700 mb-1">
                          M-PESA Confirmation Code (e.g. QK89XZ21PT)
                        </label>
                        <input
                          type="text"
                          placeholder="Enter M-Pesa transaction code"
                          value={formData.mpesaReceipt}
                          onChange={(e) => setFormData({ ...formData, mpesaReceipt: e.target.value })}
                          className="w-full text-xs px-3 py-2 border border-gray-300 rounded-lg outline-none bg-white font-mono"
                        />
                      </div>
                    )}
                  </div>
                </label>

                {/* Cash On Delivery Option */}
                <label
                  className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                    formData.paymentMethod === "Cash on Delivery"
                      ? "border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-600"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={formData.paymentMethod === "Cash on Delivery"}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                    className="mt-1 accent-emerald-600"
                  />
                  <div>
                    <span className="text-xs font-bold text-gray-900 block">Cash on Delivery (Nairobi only)</span>
                    <span className="text-[11px] text-gray-500">Pay cash or M-Pesa to our rider upon package arrival.</span>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right: Order Review */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-4 sticky top-24">
              <h3 className="text-base font-black text-[#1b432a] border-b border-gray-100 pb-2">
                Order Review ({cart.length} items)
              </h3>

              <div className="divide-y divide-gray-100 max-h-60 overflow-y-auto pr-1">
                {cart.map((item) => (
                  <div key={item.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-gray-900 truncate">{item.name}</h4>
                      <span className="text-[11px] text-gray-500">Selected Quantity: {item.quantity}</span>
                    </div>
                    <span className="font-bold text-emerald-800 shrink-0 bg-emerald-50 px-2 py-0.5 rounded text-[11px]">
                      {item.categoryName || "Remedy"}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 border-t border-gray-200 pt-3 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Total Formulations</span>
                  <span className="font-bold text-gray-900">{cart.length} item(s)</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Scope</span>
                  <span className="font-bold text-emerald-700">Kenya-Wide Express Dispatch</span>
                </div>
                <div className="flex justify-between border-t border-gray-200 pt-2 text-sm font-bold text-gray-900">
                  <span>Dispatch Mode</span>
                  <span className="text-sm font-black text-[#1b432a]">Prescription / Direct Delivery</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md transition-all hover:scale-105 cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span>Processing Order...</span>
                ) : (
                  <>
                    <span>Confirm & Place Order</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="text-center text-[11px] text-gray-400 flex items-center justify-center gap-1.5 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Certified Nature Vital Clinic (Reg: PVT-KDS97JEY)</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
