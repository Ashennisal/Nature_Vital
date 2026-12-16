"use client";

import React, { useState, useEffect } from "react";
import { Calendar, Phone, CheckCircle2, User, Mail, MessageSquare, AlertCircle, MessageCircle, ArrowRight, ExternalLink } from "lucide-react";
import { ClientServices, ClinicSettingsType, INITIAL_CLINIC_SETTINGS } from "@/lib/clientServices";

export default function ConsultationSection() {
  const [clinicSettings, setClinicSettings] = useState<ClinicSettingsType>(INITIAL_CLINIC_SETTINGS);
  const [selectedChannel, setSelectedChannel] = useState<"appointments" | "enquiries">("appointments");
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    age: "",
    gender: "Female",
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
  }, []);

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
      : "Hello Nature Vital Center, I would like to book an in-person / virtual health consultation.";

    const url = `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      ClientServices.createConsultation({
        fullName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        age: formData.age ? parseInt(formData.age) : undefined,
        gender: formData.gender,
        condition: formData.condition,
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
        message: formData.message,
      });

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
      window.open(url, "_blank");
    } catch {
      setError("An unexpected error occurred. Please try again or WhatsApp us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-16 bg-gradient-to-br from-[#12301e] via-[#1a442b] to-[#102a1b] text-white relative overflow-hidden">
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Info Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              <Calendar className="w-3.5 h-3.5 text-amber-300" />
              <span>Personalized Natural Medicine Consultation</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
              Begin Your Healing Journey with Dr. Simon Kitusawa
            </h2>

            <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
              Every body is unique. Our consultation explores your detailed health history, diet, lifestyle, and symptom progression to formulate a precise herbal treatment plan.
            </p>

            <div className="space-y-3 pt-2 text-xs sm:text-sm text-emerald-100">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Confidential one-on-one session (In-Person or Virtual Video/Phone)</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Custom herbal formulation prescription matching your condition</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Comprehensive nutritional & dietary healing protocol</span>
              </div>
            </div>

            {/* Direct Helpline */}
            <div className="pt-4 p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center shrink-0 shadow-md">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-gray-300 block">Prefer to call or WhatsApp immediately?</span>
                <a
                  href="tel:+254757590590"
                  className="text-base font-bold text-white hover:text-emerald-300 transition-colors"
                >
                  +254 757 590 590 / +254 721 488 888
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 text-gray-900 shadow-2xl border border-emerald-100">
              {submitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-xs">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1b432a]">
                    Redirecting to WhatsApp...
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong>{formData.fullName}</strong>. Your consultation details have been formulated. Click below if WhatsApp did not open automatically:
                  </p>
                  {redirectUrl && (
                    <a
                      href={redirectUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-bold py-3 px-6 rounded-xl text-xs shadow-md transition-all hover:scale-105"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Open WhatsApp Consultation Chat</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <div className="pt-2">
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          fullName: "",
                          phone: "",
                          email: "",
                          age: "",
                          gender: "Female",
                          condition: "Uterine Fibroids / Cysts",
                          preferredDate: "",
                          preferredTime: "Morning (9:00 AM - 12:00 PM)",
                          message: "",
                        });
                      }}
                      className="text-xs text-gray-500 hover:text-gray-800 font-semibold cursor-pointer underline"
                    >
                      Book Another Appointment
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg sm:text-xl font-black text-[#1b432a]">
                      Book Your Appointment
                    </h3>
                    <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                      Direct WhatsApp
                    </span>
                  </div>

                  {/* Quick Direct Buttons */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-emerald-50/70 p-2.5 rounded-xl border border-emerald-100">
                    <button
                      type="button"
                      onClick={() => handleQuickWhatsApp("appointments")}
                      className="bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-bold py-2 px-2.5 rounded-lg text-[11px] flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">Book Appointment (0757 590 590)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickWhatsApp("enquiries")}
                      className="bg-[#128C7E] hover:bg-[#075E54] text-white font-bold py-2 px-2.5 rounded-lg text-[11px] flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">General Inquiries (0721 488 888)</span>
                    </button>
                  </div>

                  {/* Destination Channel Selector */}
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Choose WhatsApp Destination: *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <label
                        onClick={() => setSelectedChannel("appointments")}
                        className={`flex items-start gap-2 p-2 rounded-xl border cursor-pointer transition-all ${
                          selectedChannel === "appointments"
                            ? "bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500"
                            : "bg-white border-gray-200"
                        }`}
                      >
                        <input
                          type="radio"
                          name="secWaChannel"
                          checked={selectedChannel === "appointments"}
                          onChange={() => setSelectedChannel("appointments")}
                          className="mt-0.5 accent-emerald-600"
                        />
                        <div className="text-[11px] leading-tight">
                          <span className="font-bold text-gray-900 block">Appointment Desk</span>
                          <span className="text-gray-500 text-[10px]">
                            {clinicSettings.phone1 || "+254 757 590 590"}
                          </span>
                        </div>
                      </label>

                      <label
                        onClick={() => setSelectedChannel("enquiries")}
                        className={`flex items-start gap-2 p-2 rounded-xl border cursor-pointer transition-all ${
                          selectedChannel === "enquiries"
                            ? "bg-emerald-50 border-emerald-500 ring-1 ring-emerald-500"
                            : "bg-white border-gray-200"
                        }`}
                      >
                        <input
                          type="radio"
                          name="secWaChannel"
                          checked={selectedChannel === "enquiries"}
                          onChange={() => setSelectedChannel("enquiries")}
                          className="mt-0.5 accent-emerald-600"
                        />
                        <div className="text-[11px] leading-tight">
                          <span className="font-bold text-gray-900 block">General Inquiries</span>
                          <span className="text-gray-500 text-[10px]">
                            {clinicSettings.phone2 || "+254 721 488 888"}
                          </span>
                        </div>
                      </label>
                    </div>
                  </div>

                  {error && (
                    <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Grace Wanjiku"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Phone Number (WhatsApp) *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +254 712 345 678"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        placeholder="e.g. name@mail.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Age
                      </label>
                      <input
                        type="number"
                        placeholder="e.g. 35"
                        value={formData.age}
                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                        className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Gender
                      </label>
                      <select
                        value={formData.gender}
                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                        className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                      >
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Condition / Health Concern *
                    </label>
                    <select
                      value={formData.condition}
                      onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                      className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                    >
                      <option value="Uterine Fibroids / Ovarian Cysts">Uterine Fibroids / Ovarian Cysts</option>
                      <option value="High Blood Pressure / Cardiovascular">High Blood Pressure / Cardiovascular</option>
                      <option value="Diabetes / Blood Sugar Management">Diabetes / Blood Sugar Management</option>
                      <option value="Peripheral Neuropathy & Nerve Pain">Peripheral Neuropathy & Nerve Pain</option>
                      <option value="Prostate Enlargement / Male Vitality">Prostate Enlargement / Male Vitality</option>
                      <option value="Infertility & Hormonal Imbalance">Infertility & Hormonal Imbalance</option>
                      <option value="Stomach Ulcers, Gastritis & Gut Health">Stomach Ulcers, Gastritis & Gut Health</option>
                      <option value="Kidney Stones / Renal Health">Kidney Stones / Renal Health</option>
                      <option value="Arthritis & Chronic Joint Pain">Arthritis & Chronic Joint Pain</option>
                      <option value="Weight Loss & Total Body Detox">Weight Loss & Total Body Detox</option>
                      <option value="Other Health Issue">Other Health Issue</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Preferred Date
                      </label>
                      <input
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Preferred Time Slot
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full text-xs px-3 py-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                      >
                        <option value="Morning (9:00 AM - 12:00 PM)">Morning (9:00 AM - 12:00 PM)</option>
                        <option value="Afternoon (1:00 PM - 4:00 PM)">Afternoon (1:00 PM - 4:00 PM)</option>
                        <option value="Evening (4:00 PM - 6:00 PM)">Evening (4:00 PM - 6:00 PM)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Brief Message / Symptoms Description
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Please describe your current symptoms, medical history, or questions..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full text-xs px-3 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-slate-950 font-black py-3.5 px-4 rounded-xl text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer disabled:opacity-50 hover:scale-102"
                  >
                    {loading ? (
                      <span>Preparing WhatsApp...</span>
                    ) : (
                      <>
                        <MessageCircle className="w-4 h-4" />
                        <span>Send Request & Open WhatsApp Consultation</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
