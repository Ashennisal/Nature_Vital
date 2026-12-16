"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { X, Calendar, CheckCircle2, AlertCircle, MessageCircle, ArrowRight, ExternalLink } from "lucide-react";
import { ClientServices, ClinicSettingsType, INITIAL_CLINIC_SETTINGS } from "@/lib/clientServices";

export default function ConsultationModal() {
  const { isConsultationModalOpen, closeConsultationModal } = useCart();
  const [clinicSettings, setClinicSettings] = useState<ClinicSettingsType>(INITIAL_CLINIC_SETTINGS);
  const [selectedChannel, setSelectedChannel] = useState<"appointments" | "enquiries">("appointments");
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    condition: "Uterine Fibroids / Cysts",
    preferredDate: "",
    preferredTime: "Morning (9:00 AM - 12:00 PM)",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [redirectUrl, setRedirectUrl] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const s = ClientServices.getClinicSettings();
      if (s) setClinicSettings(s);
    } catch {}
  }, [isConsultationModalOpen]);

  if (!isConsultationModalOpen) return null;

  const getTargetWhatsAppNumber = () => {
    if (selectedChannel === "enquiries") {
      return (clinicSettings.whatsappEnquiries || "254721488888").replace(/[^0-9]/g, "");
    }
    return (clinicSettings.whatsappAppointments || clinicSettings.whatsappNumber || "254757590590").replace(/[^0-9]/g, "");
  };

  const handleQuickWhatsApp = (channel: "appointments" | "enquiries") => {
    const num = channel === "enquiries"
      ? (clinicSettings.whatsappEnquiries || "254721488888").replace(/[^0-9]/g, "")
      : (clinicSettings.whatsappAppointments || "254757590590").replace(/[^0-9]/g, "");

    const text = channel === "enquiries"
      ? "Hello Nature Vital Team, I would like to make an inquiry about natural remedies and health consultations."
      : "Hello Nature Vital Center, I would like to book a natural medicine consultation.";

    const url = `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      ClientServices.createConsultation(formData);
      
      const targetNum = getTargetWhatsAppNumber();
      const channelTitle = selectedChannel === "appointments" ? "Appointment Booking" : "General Health Inquiry";
      
      const whatsappText = `🌿 *Nature Vital Consultation Request (${channelTitle})*
• *Full Name:* ${formData.fullName}
• *Phone:* ${formData.phone}
${formData.email ? `• *Email:* ${formData.email}\n` : ""}• *Condition/Concern:* ${formData.condition}
${formData.preferredDate ? `• *Preferred Date:* ${formData.preferredDate}\n` : ""}• *Time Slot:* ${formData.preferredTime}
${formData.message ? `• *Notes/Symptoms:* ${formData.message}\n` : ""}
_Please confirm my consultation availability._`;

      const url = `https://wa.me/${targetNum}?text=${encodeURIComponent(whatsappText)}`;
      setRedirectUrl(url);
      setSubmitted(true);
      
      // Auto redirect to WhatsApp
      window.open(url, "_blank");
    } catch {
      setError("Unable to save consultation. Please text us directly on WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100 my-6 sm:my-auto flex flex-col">
        {/* Header - Clean, Crisp & Minimal */}
        <div className="bg-white px-6 py-4 border-b border-gray-100 flex items-center justify-between shrink-0 sticky top-0 z-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              <h3 className="text-base sm:text-lg font-black text-[#0b3d1d]">
                Book WhatsApp Consultation
              </h3>
            </div>
            <p className="text-[11px] text-gray-500 mt-0.5">
              Nature Vital Wellness Centre • Dr. Simon Kitusawa
            </p>
          </div>
          <button
            onClick={closeConsultationModal}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-4">
          {submitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-700 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-black text-[#0b3d1d]">
                Redirecting to WhatsApp...
              </h4>
              <p className="text-xs text-gray-600 max-w-sm mx-auto leading-relaxed">
                Thank you <strong>{formData.fullName}</strong>. Your consultation details have been formulated. Click below if WhatsApp did not open automatically:
              </p>
              {redirectUrl && (
                <a
                  href={redirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold py-3 px-6 rounded-xl text-xs shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>Open WhatsApp Consultation Chat</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              <div className="pt-2">
                <button
                  onClick={closeConsultationModal}
                  className="text-xs text-gray-500 hover:text-gray-800 font-semibold cursor-pointer underline"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {error && (
                <div className="p-2.5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg flex items-center gap-2 font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {/* Direct 1-Click WhatsApp Action Cards */}
              <div className="space-y-2">
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-900 block">
                  Choose WhatsApp Line to Text:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {/* Channel 1: Book Appointment */}
                  <button
                    type="button"
                    onClick={() => handleQuickWhatsApp("appointments")}
                    className="p-3.5 rounded-2xl bg-gradient-to-br from-emerald-800 to-[#0b3d1d] hover:from-emerald-900 hover:to-[#082a13] text-white text-left transition-all shadow-xs flex items-center justify-between gap-3 cursor-pointer group"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                        <span className="text-xs font-black tracking-tight block truncate">
                          Book Appointment Desk
                        </span>
                      </div>
                      <span className="text-[11px] text-emerald-200 font-semibold block truncate">
                        {clinicSettings.phone1 || "+254 757 590 590"}
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-white/10 group-hover:bg-white/20 flex items-center justify-center shrink-0 transition-colors">
                      <MessageCircle className="w-4 h-4 text-emerald-300" />
                    </div>
                  </button>

                  {/* Channel 2: General Inquiries */}
                  <button
                    type="button"
                    onClick={() => handleQuickWhatsApp("enquiries")}
                    className="p-3.5 rounded-2xl bg-gradient-to-br from-[#124d26] to-[#0b3d1d] hover:from-[#175e2f] hover:to-[#082a13] text-white text-left transition-all shadow-xs flex items-center justify-between gap-3 cursor-pointer group"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                        <span className="text-xs font-black tracking-tight block truncate">
                          General Enquiries Desk
                        </span>
                      </div>
                      <span className="text-[11px] text-emerald-200 font-semibold block truncate">
                        {clinicSettings.phone2 || "+254 721 488 888"}
                      </span>
                    </div>
                    <div className="w-8 h-8 rounded-xl bg-white/10 group-hover:bg-white/20 flex items-center justify-center shrink-0 transition-colors">
                      <MessageCircle className="w-4 h-4 text-emerald-300" />
                    </div>
                  </button>
                </div>
              </div>

              {/* Form Divider */}
              <div className="relative flex py-1 items-center">
                <div className="flex-grow border-t border-gray-200" />
                <span className="flex-shrink mx-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Or Prepare Formatted Consultation
                </span>
                <div className="flex-grow border-t border-gray-200" />
              </div>

              {/* Channel Selector for Form Submission */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedChannel("appointments")}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer text-center ${
                    selectedChannel === "appointments"
                      ? "bg-[#0b3d1d] text-white border-[#0b3d1d] shadow-xs"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  Send to: Appointment Line
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedChannel("enquiries")}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer text-center ${
                    selectedChannel === "enquiries"
                      ? "bg-[#0b3d1d] text-white border-[#0b3d1d] shadow-xs"
                      : "bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  Send to: Inquiry Line
                </button>
              </div>

              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mary Wambui"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full text-xs font-medium px-3.5 py-2.5 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d] text-gray-900 placeholder:text-gray-400"
                />
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Your Phone / WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +254 700 000 000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full text-xs font-medium px-3.5 py-2.5 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d] text-gray-900 placeholder:text-gray-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Email (Optional)</label>
                  <input
                    type="email"
                    placeholder="e.g. user@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full text-xs font-medium px-3.5 py-2.5 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d] text-gray-900 placeholder:text-gray-400"
                  />
                </div>
              </div>

              {/* Condition */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Condition / Health Concern *</label>
                <select
                  value={formData.condition}
                  onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                  className="w-full text-xs font-medium px-3.5 py-2.5 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d] text-gray-900"
                >
                  <option value="Uterine Fibroids / Cysts">Uterine Fibroids / Cysts</option>
                  <option value="High Blood Pressure / Hypertension">High Blood Pressure / Hypertension</option>
                  <option value="Diabetes & Blood Sugar Control">Diabetes & Blood Sugar Control</option>
                  <option value="Neuropathy & Nerve Pain">Neuropathy & Nerve Pain</option>
                  <option value="Prostate & Men's Health">Prostate & Men's Health</option>
                  <option value="Fertility & Hormonal Balance">Fertility & Hormonal Balance</option>
                  <option value="Stomach Ulcers & Gastritis">Stomach Ulcers & Gastritis</option>
                  <option value="Joint Pain & Arthritis">Joint Pain & Arthritis</option>
                  <option value="General Body Detox & Weight">General Body Detox & Weight</option>
                  <option value="Other Health Concern">Other Health Concern</option>
                </select>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Preferred Date</label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full text-xs font-medium px-3.5 py-2.5 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d] text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Preferred Time</label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full text-xs font-medium px-3.5 py-2.5 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d] text-gray-900"
                  >
                    <option value="Morning (9:00 AM - 12:00 PM)">Morning (9:00 AM - 12:00 PM)</option>
                    <option value="Afternoon (1:00 PM - 4:00 PM)">Afternoon (1:00 PM - 4:00 PM)</option>
                    <option value="Evening (4:00 PM - 6:00 PM)">Evening (4:00 PM - 6:00 PM)</option>
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Notes / Symptoms</label>
                <textarea
                  rows={2}
                  placeholder="Share any current symptoms or questions..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full text-xs font-medium px-3.5 py-2 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d] text-gray-900 placeholder:text-gray-400"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold py-3.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>{loading ? "Preparing WhatsApp..." : "Send Request to WhatsApp"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {/* Direct Quick Link */}
              <div className="text-center pt-1">
                <button
                  type="button"
                  onClick={() => handleQuickWhatsApp(selectedChannel)}
                  className="text-[11px] text-gray-500 hover:text-[#0b3d1d] font-semibold inline-flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span>Or text directly on WhatsApp without filling form</span>
                  <ArrowRight className="w-3 h-3 text-gray-400" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
