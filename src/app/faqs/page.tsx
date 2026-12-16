"use client";

import React, { useState, useEffect } from "react";
import { INITIAL_FAQS } from "@/lib/initialData";
import { ClientServices, FAQType } from "@/lib/clientServices";
import { ChevronDown, HelpCircle, Phone, Calendar } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function FAQsPage() {
  const { openConsultationModal } = useCart();
  const [faqs, setFaqs] = useState<FAQType[]>(INITIAL_FAQS);
  const [openId, setOpenId] = useState<string | null>("faq-1");

  useEffect(() => {
    const loadFaqs = () => {
      try {
        const list = ClientServices.getFaqs();
        if (list && list.length > 0) {
          setFaqs(list);
        }
      } catch {}
    };

    loadFaqs();
    window.addEventListener("naturevital_data_updated", loadFaqs);
    return () => window.removeEventListener("naturevital_data_updated", loadFaqs);
  }, []);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="bg-[#fcfdfc] py-12">
      <div className="max-w-4xl mx-auto px-4 space-y-10">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions? We Have Answers</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-[#1b432a]">
            Frequently Asked Questions
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 max-w-xl mx-auto">
            Everything you need to know about our organic medicine remedies, doctor consultations, delivery across Kenya, and treatment protocols.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-xs transition-colors"
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-sm text-[#1b432a] hover:text-emerald-700 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-emerald-600" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-50 bg-[#f9fbf9]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still Have Questions Box */}
        <div className="bg-[#1b432a] text-white p-8 rounded-3xl text-center space-y-4">
          <h3 className="text-xl font-black">Still have health questions?</h3>
          <p className="text-xs text-emerald-100 max-w-md mx-auto">
            Contact Dr. Simon Kitusawa&apos;s wellness team directly. We are ready to advise you on your symptoms.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={openConsultationModal}
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold py-2.5 px-6 rounded-xl text-xs flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" /> Book Consultation
            </button>
            <a
              href="https://wa.me/254757590590?text=Hello%20Dr.%20Simon%20Kitusawa,%20I%20have%20a%20health%20question."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-slate-950 font-bold py-2.5 px-6 rounded-xl text-xs flex items-center gap-2"
            >
              WhatsApp Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
