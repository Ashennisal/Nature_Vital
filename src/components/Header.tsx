"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  Search,
  Heart,
  ShoppingBag,
  Menu,
  X,
  User,
  Headphones,
  Home,
  Info,
  Sparkles,
  Store,
  MapPin,
  HelpCircle,
  PhoneCall,
  ChevronRight,
  ShieldCheck,
  MessageCircle,
  Clock,
} from "lucide-react";

import { ClientServices, ClinicSettingsType, INITIAL_CLINIC_SETTINGS } from "@/lib/clientServices";

export default function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { cartCount, openCart, wishlist, openConsultationModal } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [clinicSettings, setClinicSettings] = useState<ClinicSettingsType>(INITIAL_CLINIC_SETTINGS);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const loadSettings = () => {
      try {
        const s = ClientServices.getClinicSettings();
        if (s) setClinicSettings(s);
      } catch {}
    };

    loadSettings();
    window.addEventListener("naturevital_data_updated", loadSettings);
    return () => window.removeEventListener("naturevital_data_updated", loadSettings);
  }, []);



  // Close mobile menu on route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (searchModalOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchModalOpen]);


  const navLinks = [
    { name: "Home", href: "/", icon: Home },
    { name: "About us", href: "/about-us/", icon: Info },
    { name: "What We Offer", href: "/what-we-offer/", icon: Sparkles },
    { name: "Shop", href: "/shop/", icon: Store },
  ];

  const mobileAllLinks = [
    { name: "Home", href: "/", icon: Home },
    { name: "About Us", href: "/about-us/", icon: Info },
    { name: "What We Offer", href: "/what-we-offer/", icon: Sparkles },
    { name: "Conditions We Treat", href: "/conditions-we-treat/", icon: Sparkles },
    { name: "Shop Remedies", href: "/shop/", icon: Store },
    { name: "Clinic Locations", href: "/ourlocations/", icon: MapPin },
    { name: "FAQs", href: "/faqs/", icon: HelpCircle },
    { name: "Contact Us", href: "/contact-us/", icon: PhoneCall },
  ];

  const navigateTo = (url: string) => {
    setMobileMenuOpen(false);
    if (typeof document !== "undefined") {
      document.body.style.overflow = "";
    }
    window.location.href = url;
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigateTo(`/shop/?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigateTo("/shop/");
    }
  };

  return (
    <>
      {/* Main Header Container */}
      <header className="w-full bg-white z-[990] sticky top-0 shadow-sm border-b border-gray-100 transition-all">
        {/* Upper White Row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 sm:py-3.5 flex items-center justify-between gap-3 sm:gap-4">
          {/* Mobile Left: Hamburger Button */}
          <div className="flex items-center lg:hidden shrink-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="w-10 h-10 rounded-xl bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-gray-700 hover:text-emerald-800 transition-colors cursor-pointer active:scale-95"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5 stroke-[2.2]" />
            </button>
          </div>

          {/* Logo (Centered on Mobile, Left-aligned on Desktop) */}
          <div className="flex-1 flex justify-center lg:justify-start lg:flex-initial shrink-0">
            <a href="/" className="relative flex items-center group">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 transition-transform group-hover:scale-[1.02]">
                <Image
                  src="/images/nature-vital-logo.png"
                  alt="Nature Vital Wellness Centre Kenya"
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </a>
          </div>

          {/* Desktop Center: Integrated Product Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <form onSubmit={handleSearch} className="relative w-full flex items-center">
              <Search className="w-4 h-4 text-gray-400 absolute left-4 pointer-events-none" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#f4f6f5] hover:bg-gray-100/90 text-xs text-gray-800 pl-10 pr-24 py-2.5 rounded-full border border-gray-200 outline-none focus:bg-white focus:border-emerald-700 focus:ring-1 focus:ring-emerald-700 transition-all"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-4 bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold text-xs rounded-full transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>

          {/* Right Section: Desktop Call Us & Icons + Mobile Cart Only */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            {/* Desktop Only: CALL US 24/7 Block */}
            <div className="hidden lg:flex items-center gap-2.5 pr-3 border-r border-gray-200">
              <div className="text-[#0b3d1d] shrink-0">
                <Headphones className="w-8 h-8 stroke-[1.7]" />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-900">
                  CALL US 24/7:
                </span>
                <a
                  href={`tel:${clinicSettings.phone1 || "+254757590590"}`}
                  className="text-xs sm:text-sm font-black text-[#8c8a3c] hover:text-[#0b3d1d] tracking-tight transition-colors"
                >
                  {clinicSettings.phone1 || "+254 757 590 590"}
                </a>
                <a
                  href={`tel:${clinicSettings.phone2 || "+254721488888"}`}
                  className="text-xs sm:text-sm font-black text-[#8c8a3c] hover:text-[#0b3d1d] tracking-tight transition-colors"
                >
                  {clinicSettings.phone2 || "+254 721 488 888"}
                </a>
              </div>
            </div>

            {/* Desktop Only: User Account */}
            <a
              href="/my-account/"
              className="hidden lg:flex w-10 h-10 rounded-full bg-emerald-50/60 hover:bg-emerald-100 text-[#0b3d1d] items-center justify-center transition-all border border-emerald-100 hover:scale-105 active:scale-95"
              title="My Account"
            >
              <User className="w-4 h-4 stroke-[2]" />
            </a>

            {/* Desktop Only: Wishlist */}
            <a
              href="/wishlist/"
              className="hidden lg:flex relative w-10 h-10 rounded-full bg-emerald-50/60 hover:bg-emerald-100 text-[#0b3d1d] items-center justify-center transition-all border border-emerald-100 hover:scale-105 active:scale-95"
              title="Wishlist"
            >
              <Heart className="w-4 h-4 stroke-[2]" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#c88d37] text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center shadow-xs">
                  {wishlist.length}
                </span>
              )}
            </a>

            {/* Shopping Cart Drawer Button (Visible on both Mobile & Desktop) */}
            <button
              onClick={openCart}
              className="relative w-10 h-10 rounded-full bg-emerald-50/60 hover:bg-emerald-100 text-[#0b3d1d] flex items-center justify-center transition-all border border-emerald-100 hover:scale-105 active:scale-95 cursor-pointer"
              title="Shopping Cart"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-4.5 h-4.5 stroke-[2]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#c88d37] text-white text-[10px] font-black rounded-full w-4.5 h-4.5 flex items-center justify-center shadow-xs">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Lower Dark Emerald Green Navigation Bar (Original Website Style) */}
        <div className="hidden lg:block w-full bg-[#0b3d1d] text-white border-t border-emerald-950/40 shadow-xs">
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-center h-11">
            <nav className="flex items-center gap-10 font-bold text-sm tracking-wide">
              {navLinks.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href.replace(/\/$/, "")));
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`py-2 transition-colors relative ${
                      isActive
                        ? "text-emerald-300 font-extrabold"
                        : "text-white/95 hover:text-emerald-200"
                    }`}
                  >
                    <span>{item.name}</span>
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-300 rounded-full" />
                    )}
                  </a>
                );
              })}
            </nav>
          </div>
        </div>
      </header>

      {/* Modern Slide-over Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[999] flex">
          {/* Backdrop Overlay */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
            onClick={() => {
              setMobileMenuOpen(false);
              if (typeof document !== "undefined") {
                document.body.style.overflow = "";
              }
            }}
          />

          {/* Drawer Panel */}
          <div className="relative w-[85vw] max-w-[340px] h-full bg-white shadow-2xl flex flex-col justify-between overflow-y-auto z-10 animate-in slide-in-from-left duration-300">
            {/* Drawer Top Bar */}
            <div className="p-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-20">
              <div className="relative w-10 h-10">
                <Image
                  src="/images/nature-vital-logo.png"
                  alt="Nature Vital Logo"
                  fill
                  className="object-contain object-left"
                />
              </div>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (typeof document !== "undefined") {
                    document.body.style.overflow = "";
                  }
                }}
                className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors cursor-pointer active:scale-95"
                aria-label="Close menu"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Drawer Content */}
            <div className="p-4 flex-1 space-y-4">
              {/* Search Bar */}
              <form
                onSubmit={handleSearch}
                className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-xl px-3.5 py-2.5 focus-within:bg-white focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all"
              >
                <Search className="w-4 h-4 text-gray-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Search remedies, conditions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent text-xs text-gray-900 font-medium outline-none placeholder:text-gray-400"
                />
                <button
                  type="submit"
                  className="text-[11px] font-bold text-emerald-800 uppercase px-1.5 py-0.5 rounded bg-emerald-50 hover:bg-emerald-100 transition-colors cursor-pointer"
                >
                  Go
                </button>
              </form>

              {/* Full Navigation Links */}
              <div className="space-y-1">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider px-3 mb-1.5">
                  Navigation
                </p>
                {mobileAllLinks.map((item) => {
                  const isActive = pathname === item.href || (item.href !== "/" && pathname?.startsWith(item.href.replace(/\/$/, "")));
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => navigateTo(item.href)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer text-left ${
                        isActive
                          ? "bg-emerald-50/90 text-[#0b3d1d] font-bold"
                          : "text-gray-700 hover:bg-gray-50 hover:text-gray-900 active:bg-gray-100"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 ${isActive ? "text-[#0b3d1d]" : "text-gray-400"}`} />
                        <span>{item.name}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300" />
                    </button>
                  );
                })}
              </div>

              {/* Quick Actions */}
              <div className="pt-2 border-t border-gray-100 space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openConsultationModal();
                  }}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-[#0b3d1d] hover:bg-[#124d26] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <MessageCircle className="w-4 h-4 text-emerald-300" />
                    <span>Book Direct Consultation</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-emerald-300/70" />
                </button>

                <button
                  type="button"
                  onClick={() => navigateTo("/wishlist/")}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-[#fcf8f2] text-amber-900 border border-amber-100 text-xs font-bold hover:bg-[#faeedd] transition-colors cursor-pointer text-left"
                >
                  <div className="flex items-center gap-2.5">
                    <Heart className="w-4 h-4 text-amber-700" />
                    <span>Saved Wishlist</span>
                  </div>
                  {wishlist.length > 0 && (
                    <span className="bg-[#c88d37] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                      {wishlist.length}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Drawer Footer: Split Hotline on Left + User Icon on Right in the Same Line */}
            <div className="p-4 bg-gray-50/95 border-t border-gray-100 sticky bottom-0">
              <div className="flex items-stretch gap-2.5">
                {/* Main Call Us 24/7 Card */}
                <div className="flex-1 p-3 rounded-2xl bg-white border border-gray-200 shadow-2xs flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-emerald-50 text-[#0b3d1d] flex items-center justify-center shrink-0">
                    <Headphones className="w-4 h-4 stroke-[1.8]" />
                  </div>
                  <div className="flex flex-col leading-tight min-w-0">
                    <span className="text-[9px] font-black uppercase tracking-wider text-gray-900 truncate">
                      CALL US 24/7:
                    </span>
                    <a
                      href="tel:+254757590590"
                      className="text-xs font-black text-[#8c8a3c] hover:text-[#0b3d1d] tracking-tight transition-colors truncate"
                    >
                      +254 757 590 590
                    </a>
                    <a
                      href="tel:+254721488888"
                      className="text-xs font-black text-[#8c8a3c] hover:text-[#0b3d1d] tracking-tight transition-colors truncate"
                    >
                      +254 721 488 888
                    </a>
                  </div>
                </div>

                {/* Right Side: Split Smaller Card with User Icon */}
                <a
                  href="/admin"
                  className="w-12 rounded-2xl bg-white hover:bg-emerald-50 text-gray-400 hover:text-emerald-800 border border-gray-200 shadow-2xs flex items-center justify-center transition-all shrink-0 active:scale-95 cursor-pointer"
                  title="Staff Portal"
                  aria-label="Staff Portal"
                >
                  <User className="w-5 h-5 stroke-[1.8]" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modern Search Overlay Modal */}
      {searchModalOpen && (
        <div className="fixed inset-0 z-[999] bg-black/45 backdrop-blur-xs flex items-start justify-center pt-20 px-4 animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl p-6 border border-gray-100">
            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-gray-100">
              <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                <Search className="w-4 h-4 text-emerald-700" />
                <span>Search Organic Remedies & Treatments</span>
              </div>
              <button
                onClick={() => setSearchModalOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSearch} className="space-y-4">
              <div className="relative">
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="e.g. Detox, Blood Pressure, Ulcers, Diabetes, Fertility..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-900 font-medium outline-none focus:border-emerald-600 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-gray-400"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <div className="flex flex-wrap gap-1.5 items-center">
                  <span className="text-[11px] font-bold text-gray-400 mr-1">Popular:</span>
                  {["Detox", "Diabetes", "Ulcers", "Fertility", "High BP"].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => {
                        setSearchQuery(tag);
                        navigateTo(`/shop/?search=${encodeURIComponent(tag)}`);
                        setSearchModalOpen(false);
                      }}
                      className="text-[11px] px-2.5 py-1 rounded-full bg-gray-100 hover:bg-emerald-50 hover:text-emerald-800 text-gray-600 font-medium transition-colors cursor-pointer"
                    >
                      {tag}
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  className="bg-[#0b3d1d] hover:bg-emerald-900 text-white font-bold text-xs px-5 py-2 rounded-xl uppercase tracking-wider transition-colors cursor-pointer shadow-xs"
                >
                  Search
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Sticky Mobile Bottom Navigation Bar - Exactly: Home, Shop, Locations, Contact Us */}
      <nav aria-label="Mobile navigation" className="lg:hidden fixed bottom-0 left-0 right-0 z-[990] bg-white/95 backdrop-blur-xl border-t border-gray-200 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] h-[64px] px-3">
        <div className="grid grid-cols-4 items-center h-full max-w-md mx-auto">
          {/* 1. Home */}
          <button
            type="button"
            onClick={() => navigateTo("/")}
            className={`flex flex-col items-center justify-center h-full py-1 transition-all cursor-pointer ${
              pathname === "/"
                ? "text-[#0b3d1d] font-bold"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            <Home className={`w-5 h-5 transition-transform ${pathname === "/" ? "stroke-[2.4] scale-110" : "stroke-[1.8]"}`} />
            <span className={`text-[10px] mt-0.5 tracking-tight ${pathname === "/" ? "font-bold text-[#0b3d1d]" : "font-medium"}`}>
              Home
            </span>
          </button>

          {/* 2. Shop */}
          <button
            type="button"
            onClick={() => navigateTo("/shop/")}
            className={`flex flex-col items-center justify-center h-full py-1 transition-all cursor-pointer ${
              pathname?.includes("shop")
                ? "text-[#0b3d1d] font-bold"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            <Store className={`w-5 h-5 transition-transform ${pathname?.includes("shop") ? "stroke-[2.4] scale-110" : "stroke-[1.8]"}`} />
            <span className={`text-[10px] mt-0.5 tracking-tight ${pathname?.includes("shop") ? "font-bold text-[#0b3d1d]" : "font-medium"}`}>
              Shop
            </span>
          </button>

          {/* 3. Locations */}
          <button
            type="button"
            onClick={() => navigateTo("/ourlocations/")}
            className={`flex flex-col items-center justify-center h-full py-1 transition-all cursor-pointer ${
              pathname?.includes("ourlocations")
                ? "text-[#0b3d1d] font-bold"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            <MapPin className={`w-5 h-5 transition-transform ${pathname?.includes("ourlocations") ? "stroke-[2.4] scale-110" : "stroke-[1.8]"}`} />
            <span className={`text-[10px] mt-0.5 tracking-tight ${pathname?.includes("ourlocations") ? "font-bold text-[#0b3d1d]" : "font-medium"}`}>
              Locations
            </span>
          </button>

          {/* 4. Contact Us */}
          <button
            type="button"
            onClick={() => navigateTo("/contact-us/")}
            className={`flex flex-col items-center justify-center h-full py-1 transition-all cursor-pointer ${
              pathname?.includes("contact-us")
                ? "text-[#0b3d1d] font-bold"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            <PhoneCall className={`w-5 h-5 transition-transform ${pathname?.includes("contact-us") ? "stroke-[2.4] scale-110" : "stroke-[1.8]"}`} />
            <span className={`text-[10px] mt-0.5 tracking-tight ${pathname?.includes("contact-us") ? "font-bold text-[#0b3d1d]" : "font-medium"}`}>
              Contact Us
            </span>
          </button>
        </div>
      </nav>

    </>
  );
}
