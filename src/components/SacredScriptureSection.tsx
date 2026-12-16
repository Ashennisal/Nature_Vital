"use client";

import React from "react";
import Image from "next/image";
import { Quote } from "lucide-react";

export default function SacredScriptureSection() {
  return (
    <section className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Quotes with Circular Quote Badge */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 pl-0 sm:pl-4 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Olive Green Quote Icon Circle */}
            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#9ea85b] flex items-center justify-center text-white shadow-xs mx-auto lg:mx-0">
              <Quote className="w-10 h-10 sm:w-12 sm:h-12 fill-white stroke-0" />
            </div>

            {/* Sacred Scripture Text */}
            <div className="space-y-4 text-sm sm:text-base text-[#0b3d1d] font-normal leading-relaxed">
              <p>
                <strong className="font-bold">&ldquo;Qur’an 2:172</strong> &mdash; &ldquo;O believers! Eat from the good things We have provided for you. And give thanks to Allah if you truly worship Him.&rdquo;
              </p>
              <p>
                <strong className="font-bold">&ldquo;Genesis 1:29</strong> &mdash; &ldquo;Behold, I have given you every herb bearing seed, which is upon the face of all the earth... to you it shall be for meat.&rdquo;
              </p>
            </div>
          </div>

          {/* Right Column: Dr. Simon Kitusawa Portrait with Overlay Caption */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/4.8] rounded-3xl overflow-hidden shadow-lg border border-emerald-100 flex flex-col justify-end group">
              <Image
                src="/images/doctor_photo.png"
                alt="Dr. Simon Kitusawa - Nature Vital Wellness Centre"
                fill
                priority
                className="object-cover object-center group-hover:scale-102 transition-transform duration-500"
              />

              {/* Exact Linear Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-[#0c0c0c]/90 pointer-events-none" />

              {/* Bottom Text Overlay */}
              <div className="relative z-10 p-5 sm:p-6 text-center text-white">
                <p className="text-xs sm:text-sm text-gray-100 font-medium leading-relaxed max-w-sm mx-auto drop-shadow-sm">
                  These sacred words are the foundation of our practice &mdash; reminding us that the remedies we seek have always been provided by the Creator through nature.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
