"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Headphones, Mail } from "lucide-react";
import { ClientServices, ClinicSettingsType, INITIAL_CLINIC_SETTINGS } from "@/lib/clientServices";

export default function Footer() {
  const pathname = usePathname();
  const [clinicSettings, setClinicSettings] = useState<ClinicSettingsType>(INITIAL_CLINIC_SETTINGS);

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



  return (
    <footer className="w-full bg-white text-gray-800 border-t border-gray-200">
      {/* Top Contact Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-10 border-b border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* CALL US 24/7 */}
          <div className="flex items-start gap-4">
            <div className="text-[#1b432a] shrink-0 mt-1">
              <Headphones className="w-12 h-12 stroke-[1.25]" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-900 block mb-1">
                CALL US 24/7
              </span>
              <div className="space-y-0.5">
                <a
                  href={`tel:${clinicSettings.phone1 || "+254757590590"}`}
                  className="block text-xl sm:text-2xl font-black text-[#9ea85b] hover:text-[#889640] tracking-tight transition-colors"
                >
                  {clinicSettings.phone1 || "+254 757 590 590"}
                </a>
                <a
                  href={`tel:${clinicSettings.phone2 || "+254721488888"}`}
                  className="block text-xl sm:text-2xl font-black text-[#9ea85b] hover:text-[#889640] tracking-tight transition-colors"
                >
                  {clinicSettings.phone2 || "+254 721 488 888"}
                </a>
              </div>
            </div>
          </div>

          {/* EMAIL US */}
          <div className="flex items-start gap-4">
            <div className="text-[#1b432a] shrink-0 mt-1">
              <Mail className="w-12 h-12 stroke-[1.25]" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-gray-900 block mb-1">
                EMAIL US
              </span>
              <div className="space-y-1">
                <a
                  href={`mailto:${clinicSettings.email || "info@naturevitalcenter.com"}`}
                  className="block text-xs sm:text-sm text-gray-700 underline hover:text-[#9ea85b] font-medium transition-colors"
                >
                  {clinicSettings.email || "info@naturevitalcenter.com"}
                </a>
                <a
                  href="mailto:naturevitalcenter@gmail.com"
                  className="block text-xs sm:text-sm text-gray-700 underline hover:text-[#9ea85b] font-medium transition-colors"
                >
                  naturevitalcenter@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* FOLLOW US */}
          <div className="md:pl-6">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-900 block mb-3">
              FOLLOW US
            </span>
            <div className="flex items-center gap-4 text-[#9ea85b]">
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1b432a] transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.374 14.5 5 15.5 5H18V0h-3.808C10.592 0 9 1.592 9 4.615V8z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1b432a] transition-colors"
                aria-label="YouTube"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* Twitter / X */}
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1b432a] transition-colors"
                aria-label="Twitter"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>

              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#1b432a] transition-colors"
                aria-label="TikTok"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Clinics */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Col 1: Logo */}
          <div className="md:col-span-3 flex items-center md:items-start justify-center md:justify-start">
            <Link href="/" className="relative w-32 h-32 block">
              <Image
                src="/images/nature-vital-logo.png"
                alt="Nature Vital Wellness Center"
                fill
                priority
                className="object-contain"
              />
            </Link>
          </div>

          {/* Col 2: MAIN CENTRE (with vertical divider) */}
          <div className="md:col-span-4 md:border-r border-gray-200 md:pr-8 space-y-3 text-xs text-gray-600">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900">
              MAIN CENTRE
            </h3>

            <div className="space-y-0.5 leading-relaxed font-medium">
              <p>Connection Plaza 1st Floor,</p>
              <p>Hotel Connections, Mombasa Road,</p>
              <p>Mlolongo.</p>
            </div>

            <div className="pt-2 space-y-0.5 leading-relaxed">
              <p className="font-semibold text-gray-700">Monday – Saturday:</p>
              <p className="font-medium">8:00 am – 4:00pm</p>
            </div>

            <div className="space-y-0.5 leading-relaxed">
              <p className="font-semibold text-gray-700">Sunday:</p>
              <p className="font-medium">9:00 am – 5:00pm</p>
            </div>
          </div>

          {/* Col 3: INFORMATION */}
          <div className="md:col-span-2 space-y-3 text-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900">
              INFORMATION
            </h3>
            <ul className="space-y-2.5 font-medium text-gray-600">
              <li>
                <Link href="/about-us" className="hover:text-[#9ea85b] transition-colors">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/what-we-offer" className="hover:text-[#9ea85b] transition-colors">
                  What We Offer
                </Link>
              </li>
              <li>
                <Link href="/ourlocations" className="hover:text-[#9ea85b] transition-colors">
                  Our Clinics
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-[#9ea85b] transition-colors">
                  Find Us
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-[#9ea85b] transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: MY ACCOUNT */}
          <div className="md:col-span-3 space-y-3 text-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900">
              MY ACCOUNT
            </h3>
            <ul className="space-y-2.5 font-medium text-gray-600">
              <li>
                <Link href="/admin" className="hover:text-[#9ea85b] transition-colors">
                  My Account
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-[#9ea85b] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-[#9ea85b] transition-colors">
                  Shopping cart
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-[#9ea85b] transition-colors">
                  Shop
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-gray-200 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500 font-medium">
          <p>
            Copyright © 2026{" "}
            <span className="text-[#9ea85b] font-semibold">Nature Vital Wellness Center</span>. All
            Rights Reserved.
          </p>
          <div className="flex items-center gap-2">
            <Link
              href="/admin"
              className="text-gray-400 hover:text-[#0b3d1d] transition-colors p-1 rounded hover:bg-gray-100"
              title="Staff Portal Login"
              aria-label="Staff Portal Login"
            >
              <svg
                className="w-3.5 h-3.5 opacity-60 hover:opacity-100 transition-opacity"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
