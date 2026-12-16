"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, X, Send } from "lucide-react";
import { ClientServices } from "@/lib/clientServices";

export default function WhatsAppWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [selectedChannel, setSelectedChannel] = useState<"appointments" | "enquiries">("appointments");
  const [appointmentsNum, setAppointmentsNum] = useState("254757590590");
  const [enquiriesNum, setEnquiriesNum] = useState("254721488888");

  useEffect(() => {
    try {
      const settings = ClientServices.getClinicSettings();
      if (settings?.whatsappAppointments) {
        setAppointmentsNum(settings.whatsappAppointments.replace(/[^0-9]/g, ""));
      } else if (settings?.whatsappNumber) {
        setAppointmentsNum(settings.whatsappNumber.replace(/[^0-9]/g, ""));
      }
      if (settings?.whatsappEnquiries) {
        setEnquiriesNum(settings.whatsappEnquiries.replace(/[^0-9]/g, ""));
      }
    } catch {}
  }, [isOpen]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const activeNum = selectedChannel === "appointments" ? appointmentsNum : enquiriesNum;
    const defaultText = selectedChannel === "appointments"
      ? "Hello Dr. Simon Kitusawa, I would like to book a health consultation."
      : "Hello Nature Vital, I would like to inquire about your natural remedies.";
    const text = message.trim() || defaultText;
    const url = `https://wa.me/${activeNum}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    setMessage("");
    setIsOpen(false);
  };

  return (
    <div className={`fixed bottom-20 sm:bottom-6 right-3 sm:right-6 z-40 flex flex-col items-end print:hidden ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
      {/* Expanded Chat Box */}
      {isOpen && (
        <div className="mb-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-fadeIn">
          {/* Header */}
          <div className="bg-[#075E54] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white text-[#075E54] font-black flex items-center justify-center text-sm shadow-sm">
                  NV
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" />
              </div>
              <div>
                <h4 className="font-bold text-sm leading-tight">Dr. Simon Kitusawa</h4>
                <span className="text-[10px] text-emerald-200">Nature Vital Wellness Specialist • Online</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Channel Selector */}
          <div className="bg-[#0b3d1d] px-3 py-2 flex items-center gap-1.5 border-t border-emerald-800">
            <button
              type="button"
              onClick={() => setSelectedChannel("appointments")}
              className={`flex-1 py-1.5 px-2 rounded-lg text-[10px] font-bold transition-all text-center cursor-pointer ${
                selectedChannel === "appointments"
                  ? "bg-[#25D366] text-slate-950 shadow-xs"
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              }`}
            >
              Book Appointment
            </button>
            <button
              type="button"
              onClick={() => setSelectedChannel("enquiries")}
              className={`flex-1 py-1.5 px-2 rounded-lg text-[10px] font-bold transition-all text-center cursor-pointer ${
                selectedChannel === "enquiries"
                  ? "bg-[#25D366] text-slate-950 shadow-xs"
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              }`}
            >
              General Inquiries
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-[#ECE5DD] space-y-3 min-h-[160px] flex flex-col justify-end">
            <div className="bg-white p-3 rounded-2xl rounded-tl-xs text-xs text-gray-800 shadow-xs max-w-[88%] space-y-1">
              <p className="font-semibold text-emerald-900">
                {selectedChannel === "appointments" ? "Doctor Consultation Desk" : "Remedies & Health Inquiries"}
              </p>
              <p className="text-gray-700">
                {selectedChannel === "appointments"
                  ? "Chatting with Dr. Kitusawa's appointment line (+254 757 590 590). How can we help schedule your visit or virtual consultation?"
                  : "Chatting with Nature Vital Treatment Inquiries (+254 721 488 888). Ask about remedies for Fibroids, Blood Pressure, Ulcers, or Diabetes."}
              </p>
              <span className="text-[9px] text-gray-400 block text-right">Online now</span>
            </div>
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="p-2.5 bg-white border-t border-gray-100 flex items-center gap-2">
            <input
              type="text"
              placeholder={selectedChannel === "appointments" ? "Type to book appointment..." : "Ask about a remedy..."}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="flex-1 text-xs px-3 py-2 border border-gray-200 rounded-full outline-none focus:border-emerald-600"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white flex items-center justify-center shrink-0 shadow-sm transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4 ml-0.5" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Button with "Need Help? Chat with us" Badge */}
      <div className="flex items-center gap-2 pointer-events-auto">
        {!isOpen && (
          <div
            onClick={() => setIsOpen(true)}
            className="bg-white text-gray-800 text-xs font-medium px-3 py-1.5 rounded-lg shadow-md border border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors hidden sm:block"
          >
            Need Help? <strong className="text-gray-900">Chat with us</strong>
          </div>
        )}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white flex items-center justify-center shadow-2xl hover:scale-105 transition-all cursor-pointer"
          aria-label="Chat with Dr. Kitusawa on WhatsApp"
        >
          <MessageCircle className="w-7 h-7 fill-white" />
        </button>
      </div>
    </div>
  );
}
