import React from "react";
import Image from "next/image";

interface CanvaLetterheadProps {
  children: React.ReactNode;
  className?: string;
}

export function CanvaLetterheadSheet({ children, className = "" }: CanvaLetterheadProps) {
  return (
    <div
      className={`relative w-full bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col justify-between print:shadow-none print:border-none print:rounded-none min-h-[820px] ${className}`}
      style={{
        WebkitPrintColorAdjust: "exact",
        printColorAdjust: "exact",
      }}
    >
      {/* 100% Genuine Canva Exported Letterhead Background (Header & Footer) */}
      <div className="absolute inset-0 pointer-events-none z-0 select-none">
        <Image
          src="/images/letterhead_bg.png"
          alt="Nature Vital Letterhead"
          fill
          priority
          className="object-fill w-full h-full"
          sizes="(max-width: 1024px) 100vw, 900px"
        />
      </div>

      {/* Top Header Clearance (protects the Canva logo & header text) */}
      <div className="relative z-10 h-28 sm:h-32 shrink-0 pointer-events-none" />

      {/* Middle Document Body */}
      <div className="relative z-10 px-6 sm:px-10 py-2 space-y-5 flex-1">
        {children}
      </div>

      {/* Bottom Footer Clearance (protects the Canva 3-column branch footer & ribbons) */}
      <div className="relative z-10 h-28 sm:h-32 shrink-0 pointer-events-none" />
    </div>
  );
}

// Backward-compatible exports
export function LetterheadHeader() {
  return null;
}

export function LetterheadFooter() {
  return null;
}
