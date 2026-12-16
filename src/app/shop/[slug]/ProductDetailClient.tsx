"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { INITIAL_PRODUCTS, ProductType } from "@/lib/initialData";
import { ClientServices } from "@/lib/clientServices";
import ProductCard from "@/components/ProductCard";
import {
  ShoppingBag,
  Heart,
  Star,
  CheckCircle2,
  ShieldCheck,
  Truck,
  MessageCircle,
  Calendar,
} from "lucide-react";

export default function ProductDetailClient() {
  const params = useParams();
  const slug = params?.slug as string;

  const { addToCart, toggleWishlist, isInWishlist, openConsultationModal } = useCart();
  const [allProducts, setAllProducts] = useState<ProductType[]>(INITIAL_PRODUCTS);
  const [product, setProduct] = useState<ProductType | null>(() => {
    return INITIAL_PRODUCTS.find((p) => p.slug === slug || p.id === slug) || null;
  });
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<"benefits" | "usage" | "reviews">("benefits");

  useEffect(() => {
    const loadProducts = () => {
      try {
        const list = ClientServices.getProducts();
        if (list && list.length > 0) {
          setAllProducts(list);
          const found = list.find((p) => p.slug === slug || p.id === slug);
          if (found) {
            setProduct(found);
          }
        }
      } catch {}
    };

    loadProducts();
    window.addEventListener("naturevital_data_updated", loadProducts);
    return () => window.removeEventListener("naturevital_data_updated", loadProducts);
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-4">
        <h2 className="text-xl font-bold text-gray-800">Product not found</h2>
        <p className="text-xs text-gray-500 mt-1 mb-4">The herbal formulation you requested is not available.</p>
        <Link href="/shop" className="bg-emerald-600 text-white font-bold text-xs py-2 px-5 rounded-lg">
          Back to Shop Catalog
        </Link>
      </div>
    );
  }

  const isWish = isInWishlist(product.id);
  const relatedProducts = allProducts.filter(
    (p) => p.categorySlug === product.categorySlug && p.id !== product.id
  ).slice(0, 4);

  const sendWhatsAppMessage = (type: "appointments" | "enquiries") => {
    let whatsapp = type === "appointments" ? "254757590590" : "254721488888";
    try {
      const s = ClientServices.getClinicSettings();
      if (type === "appointments" && s?.whatsappAppointments) {
        whatsapp = s.whatsappAppointments.replace(/[^0-9]/g, "");
      } else if (type === "enquiries" && s?.whatsappEnquiries) {
        whatsapp = s.whatsappEnquiries.replace(/[^0-9]/g, "");
      } else if (s?.whatsappNumber) {
        whatsapp = s.whatsappNumber.replace(/[^0-9]/g, "");
      }
    } catch {}

    const text =
      type === "appointments"
        ? `Hello Nature Vital Wellness Centre, I would like to book a consultation regarding *${product.name}*. Please advise on available appointment slots with Dr. Simon Kitusawa.`
        : `Hello Nature Vital Wellness Centre, I am inquiring about the herbal remedy *${product.name}*. Could you please provide dosage and pricing details?`;

    window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div className="bg-[#fcfdfc] py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 space-y-10">
        {/* Breadcrumbs */}
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Link href="/" className="hover:text-emerald-700">Home</Link>
          <span>&gt;</span>
          <Link href="/shop" className="hover:text-emerald-700">Shop</Link>
          <span>&gt;</span>
          <Link href={`/shop?category=${product.categorySlug}`} className="hover:text-emerald-700 font-medium">
            {product.categoryName}
          </Link>
          <span>&gt;</span>
          <span className="text-emerald-900 font-bold truncate max-w-xs">{product.name}</span>
        </div>

        {/* Main Product Showcase */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Product Image */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative w-full aspect-square max-w-md bg-[#f7faf8] rounded-2xl overflow-hidden border border-emerald-100/80 p-6 flex items-center justify-center">
              <Image
                src={product.image || "/images/bottles.png"}
                alt={product.name}
                fill
                priority
                className="object-contain p-4 drop-shadow-md"
              />
              {product.isBestSeller && (
                <span className="absolute top-4 left-4 bg-amber-500 text-slate-950 font-black text-xs uppercase px-3 py-1 rounded-sm shadow-xs">
                  Best Seller
                </span>
              )}
            </div>

            {/* Badges under image */}
            <div className="grid grid-cols-3 gap-3 w-full max-w-md mt-4 text-center">
              <div className="bg-emerald-50 p-2.5 rounded-xl text-[11px] font-bold text-emerald-800 flex flex-col items-center">
                <ShieldCheck className="w-4 h-4 text-emerald-600 mb-1" />
                <span>100% Organic</span>
              </div>
              <div className="bg-emerald-50 p-2.5 rounded-xl text-[11px] font-bold text-emerald-800 flex flex-col items-center">
                <Truck className="w-4 h-4 text-emerald-600 mb-1" />
                <span>Fast Kenya Dispatch</span>
              </div>
              <div className="bg-emerald-50 p-2.5 rounded-xl text-[11px] font-bold text-emerald-800 flex flex-col items-center">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 mb-1" />
                <span>Reg: PVT-KDS97JEY</span>
              </div>
            </div>
          </div>

          {/* Right: Product Info & Order Action */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              <span className="inline-block bg-emerald-100 text-emerald-900 text-xs font-extrabold uppercase px-3 py-1 rounded-full tracking-wider mb-2">
                {product.categoryName}
              </span>

              <h1 className="text-2xl sm:text-3xl font-black text-[#1b432a] leading-snug">
                {product.name}
              </h1>

              {/* Rating & Reviews */}
              <div className="flex items-center gap-2 mt-2.5">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(product.rating)
                          ? "fill-amber-400 text-amber-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-bold text-gray-700">
                  {product.rating} / 5.0
                </span>
                <span className="text-xs text-gray-400">
                  ({product.reviewCount} verified Kenyan patients)
                </span>
              </div>

              {/* Availability & Formulation Badge */}
              <div className="flex flex-wrap items-center gap-2.5 my-4">
                <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-900 font-extrabold text-xs px-3 py-1.5 rounded-lg">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  100% Pure Botanical Formulation
                </span>
                <span className="text-xs bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold px-2.5 py-1 rounded-md">
                  In Stock & Ready for Dispatch
                </span>
              </div>

              {/* Subtitle */}
              <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Quantity and Actions */}
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <div className="flex flex-wrap items-center gap-4">
                {/* Qty Selector */}
                <div className="flex items-center border border-gray-300 rounded-xl overflow-hidden bg-gray-50">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3.5 py-3 text-sm font-bold text-gray-700 hover:bg-gray-200 transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 py-3 text-sm font-bold text-gray-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3.5 py-3 text-sm font-bold text-gray-700 hover:bg-gray-200 transition-colors"
                  >
                    +
                  </button>
                </div>

                {/* Add to Inquiry / Cart */}
                <button
                  onClick={() => addToCart(product, quantity)}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md transition-all hover:scale-105 cursor-pointer"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span>Request Remedy / Add to Order</span>
                </button>

                {/* Wishlist */}
                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-3.5 rounded-xl border flex items-center justify-center transition-colors ${
                    isWish
                      ? "bg-rose-50 border-rose-200 text-rose-600"
                      : "border-gray-300 text-gray-600 hover:text-emerald-700 hover:bg-emerald-50"
                  }`}
                  title="Wishlist"
                >
                  <Heart className={`w-5 h-5 ${isWish ? "fill-rose-600" : ""}`} />
                </button>
              </div>

              {/* Doctor Consultation / Direct WhatsApp Inquiry Options */}
              <div className="space-y-2 pt-1">
                <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block">
                  Direct WhatsApp Support Lines:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => sendWhatsAppMessage("appointments")}
                    className="w-full bg-[#1b432a] hover:bg-emerald-900 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
                  >
                    <Calendar className="w-4 h-4 text-emerald-300" />
                    <span>Book Appointment Line</span>
                  </button>

                  <button
                    onClick={() => sendWhatsAppMessage("enquiries")}
                    className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>General Enquiry & Remedies Line</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Tabs: Benefits, Usage, Reviews */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200 shadow-xs space-y-6">
          <div className="flex border-b border-gray-200 gap-6">
            <button
              onClick={() => setActiveTab("benefits")}
              className={`pb-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === "benefits"
                  ? "border-emerald-600 text-emerald-800"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              Key Health Benefits
            </button>
            <button
              onClick={() => setActiveTab("usage")}
              className={`pb-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === "usage"
                  ? "border-emerald-600 text-emerald-800"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              Dosage & Clinical Usage
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`pb-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === "reviews"
                  ? "border-emerald-600 text-emerald-800"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              Patient Reviews ({product.reviewCount})
            </button>
          </div>

          <div>
            {activeTab === "benefits" && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-gray-900">Why Nature Vital {product.name} is Effective:</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {product.benefits?.map((benefit, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 bg-emerald-50/60 rounded-xl border border-emerald-100">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-800 font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "usage" && (
              <div className="space-y-3 max-w-2xl">
                <h3 className="text-base font-bold text-gray-900">Recommended Administration:</h3>
                <p className="text-xs sm:text-sm text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-200">
                  {product.usageGuide}
                </p>
                <p className="text-xs text-gray-500 italic">
                  * For personalized dosage tailored to chronic conditions, please consult Dr. Simon Kitusawa or our clinic nutritionists.
                </p>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-4 max-w-2xl">
                <h3 className="text-base font-bold text-gray-900">Patient Experiences:</h3>
                <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-gray-900">Verified Buyer • Nairobi</span>
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-gray-700">
                    &ldquo;Within two weeks of starting this remedy along with the recommended diet, my symptoms improved drastically. Highly recommended!&rdquo;
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Formulations */}
        {relatedProducts.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-xl sm:text-2xl font-black text-[#1b432a]">
              Related Remedies in {product.categoryName}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
