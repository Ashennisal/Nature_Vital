"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { INITIAL_CLINIC_LOCATIONS, type ClinicLocationType } from "@/lib/clientServices";
import { INITIAL_PRODUCTS } from "@/lib/initialData";

type Channel = "appointments" | "enquiries";
type Language = "en" | "sw";
type Entry = {
  id: number; channel: Channel; text: string; product?: string; branchId?: string;
  distance?: number; showTown: boolean; town: string; error?: string; locating: boolean;
};

// Town-centre coordinates give an approximate straight-line distance.
const coordinates: Record<string, [number, number]> = {
  "loc-1": [-1.2848333, 36.8234722], "loc-2": [-1.3981, 36.9434],
  "loc-3": [-1.5177, 37.2634], "loc-4": [-1.1495, 37.5266],
  "loc-5": [-1.7808, 37.6288], "loc-6": [-2.0758, 37.4778],
  "loc-7": [-2.2784, 37.8265], "loc-8": [-1.2643, 37.3187],
};
const topics = [
  ["ClearBalance", /clearbalance|fibroid|cyst|uvimbe|hormonal/i],
  ["BP Harmony", /bp harmony|blood pressure|hypertension|presha/i],
  ["Super Glucoherb", /glucoherb|diabet|sukari/i],
  ["GutHarmony", /gutharmony|ulcer|tumbo|acid|gastritis/i],
  ["Nerve Flex", /nerve flex|neuropath|sciatic|ganzi|nerves/i],
  ["ProstaEase", /prostaease|prostate|tezi dume/i],
  ["Vital KidneyCare", /kidneycare|kidney|figo|renal/i],
  ["Nature Super Detox", /super detox|detox|cleanse/i],
  ["Joint Guard", /joint guard|arthritis|joint pain|viungo/i],
] as const;
const swahili = /\b(habari|jambo|nataka|naomba|nisaidie|dawa|kliniki|tawi|wapi|lini|asante|presha|sukari|miadi|tumbo|figo|viungo|ganzi|uvimbe|karibu|nina|tafadhali)\b/i;

function productFor(text: string) {
  const topic = topics.find(([, words]) => words.test(text));
  return topic && INITIAL_PRODUCTS.find((item) => item.name.startsWith(topic[0]))?.name;
}

function distanceKm(a: number, b: number, c: number, d: number) {
  const rad = (n: number) => n * Math.PI / 180;
  const x = rad(c - a), y = rad(d - b);
  const value = Math.sin(x / 2) ** 2 + Math.cos(rad(a)) * Math.cos(rad(c)) * Math.sin(y / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
}

function findTown(query: string) {
  const value = query.trim().toLowerCase();
  if (!value) return undefined;
  const aliases: Record<string, string> = {
    nairobi: "loc-1", cbd: "loc-1", mlolongo: "loc-2", machakos: "loc-3",
    matuu: "loc-4", wote: "loc-5", emali: "loc-6", makindu: "loc-7", tala: "loc-8",
  };
  const match = Object.entries(aliases).find(([town]) => value.includes(town));
  return match && INITIAL_CLINIC_LOCATIONS.find((branch) => branch.id === match[1]);
}

function openNow(branch: ClinicLocationType, now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Nairobi", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const day = get("weekday"), minutes = Number(get("hour")) * 60 + Number(get("minute"));
  const longHours = branch.id === "loc-1" || branch.id === "loc-2";
  if (day === "Sun") return longHours && minutes >= 840 && minutes < 1080;
  return minutes >= 480 && minutes < (day === "Sat" && !longHours ? 840 : 1080);
}

function buildWhatsAppHandoverUrl(branch: ClinicLocationType, channel: Channel, message: string) {
  const number = branch.whatsapp || "254727330332";
  const text = channel === "appointments"
    ? `Hello Nature Vital Center (${branch.town}), I would like to book a consultation. ${message}`
    : `Hello Nature Vital Center (${branch.town}), I have an inquiry about your natural remedies. ${message}`;
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}

export default function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [channel, setChannel] = useState<Channel>("appointments");
  const [language, setLanguage] = useState<Language>("en");
  const [message, setMessage] = useState("");
  const [entries, setEntries] = useState<Entry[]>([]);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(timer);
  }, []);

  function update(id: number, changes: Partial<Entry>) {
    setEntries((current) => current.map((entry) => entry.id === id ? { ...entry, ...changes } : entry));
  }

  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = message.trim();
    if (!text) return;
    if (swahili.test(text)) setLanguage("sw");
    setEntries((current) => [...current, {
      id: Date.now() + Math.random(), channel, text, product: productFor(text),
      showTown: false, town: "", locating: false,
    }]);
    setMessage("");
  }

  function locate(id: number) {
    if (!navigator.geolocation) {
      update(id, { showTown: true, error: "GPS is unavailable. Enter your area or choose a branch." });
      return;
    }
    update(id, { locating: true, error: undefined });
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        const closest = INITIAL_CLINIC_LOCATIONS.map((branch) => ({
          branch, km: distanceKm(coords.latitude, coords.longitude, ...coordinates[branch.id]),
        })).sort((a, b) => a.km - b.km)[0];
        update(id, { branchId: closest.branch.id, distance: closest.km, locating: false, showTown: false });
      },
      () => update(id, {
        locating: false, showTown: true,
        error: language === "sw" ? "Hatukuweza kupata eneo lako. Andika mji au chagua tawi." : "Could not get your location. Enter a town or choose a branch.",
      }),
      { timeout: 10_000, maximumAge: 60_000 },
    );
  }

  function choose(entry: Entry, town = entry.town) {
    const branch = findTown(town);
    if (branch) update(entry.id, { branchId: branch.id, distance: undefined, showTown: false, error: undefined });
    else update(entry.id, { error: language === "sw" ? "Eneo halijatambuliwa. Chagua tawi hapa chini." : "Area not recognised. Choose a branch below." });
  }

  return (
    <div className={`fixed bottom-20 sm:bottom-6 right-3 sm:right-6 z-50 flex flex-col items-end print:hidden ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
      {isOpen && <div className="mb-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-fadeIn">
        <div className="bg-[#075E54] text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative shrink-0"><div className="w-10 h-10 rounded-full bg-white text-[#075E54] font-black flex items-center justify-center text-sm shadow-sm">NV</div><span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-white" /></div>
            <div className="min-w-0"><h4 className="font-bold text-sm leading-tight">Dr. Simon Kitusawa</h4><span className="text-[10px] text-emerald-200">Nature Vital Wellness Specialist • Online</span></div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button type="button" onClick={() => setLanguage(language === "en" ? "sw" : "en")} aria-label="Switch chat language" className="rounded-full border border-white/50 px-2 py-1 text-[10px] font-bold cursor-pointer"><span className={language === "en" ? "text-[#25D366]" : ""}>EN</span> | <span className={language === "sw" ? "text-[#25D366]" : ""}>SW</span></button>
            <button type="button" onClick={() => setIsOpen(false)} aria-label="Close chat" className="p-1 rounded-full hover:bg-white/10 cursor-pointer"><X className="w-5 h-5" /></button>
          </div>
        </div>
        <div className="bg-[#0b3d1d] px-3 py-2 flex gap-1.5">
          {(["appointments", "enquiries"] as const).map((item) => <button key={item} type="button" onClick={() => setChannel(item)} className={`flex-1 py-1.5 px-2 rounded-lg text-[10px] font-bold cursor-pointer ${channel === item ? "bg-[#25D366] text-slate-950" : "text-gray-300 hover:text-white hover:bg-white/10"}`}>{item === "appointments" ? "Book Appointment" : "General Inquiries"}</button>)}
        </div>
        <div className="p-4 bg-[#ECE5DD] space-y-3 min-h-[160px] max-h-[55vh] overflow-y-auto flex flex-col" role="log" aria-live="polite">
          <div className="bg-white p-3 rounded-2xl rounded-tl-xs text-xs text-gray-800 shadow-xs max-w-[88%] space-y-1">
            <p className="font-semibold text-emerald-900">{channel === "appointments" ? "Doctor Consultation Desk" : "Remedies & Health Inquiries"}</p>
            <p>{language === "sw" ? "Karibu! Tuambie unachohitaji, kisha tutakusaidia kupata tawi lililo karibu." : channel === "appointments" ? "Tell us about the consultation you need, then find your nearest clinic." : "Ask about a remedy or health concern, then find your nearest centre."}</p>
          </div>
          {entries.filter((entry) => entry.channel === channel).map((entry) => {
            const branch = INITIAL_CLINIC_LOCATIONS.find((item) => item.id === entry.branchId);
            return <React.Fragment key={entry.id}>
              <div className="self-end bg-[#0b3d1d] text-white p-3 rounded-2xl rounded-tr-xs text-xs max-w-[88%] break-words">{entry.text}</div>
              <div className="bg-white p-3 rounded-2xl rounded-tl-xs text-xs text-gray-800 shadow-xs space-y-3">
                <p className="font-semibold text-emerald-900">{language === "sw" ? "Msaidizi wa Nature Vital" : "Nature Vital Assistant"}</p>
                <p>{entry.product ? language === "sw" ? `${entry.product} inaweza kuwa muhimu kwa swali lako. Mtaalamu wetu anaweza kukushauri baada ya kuzungumza nawe.` : `${entry.product} may be relevant to your question. Our team can discuss whether it suits your needs.` : language === "sw" ? "Asante kwa ujumbe wako. Tutakuunganisha na tawi lililo karibu ili upate msaada zaidi." : "Thanks for your message. Let's find your nearest branch so our team can help further."}</p>
                {!branch && <>
                  <div className="flex flex-wrap gap-2">
                    <button type="button" onClick={() => locate(entry.id)} disabled={entry.locating} className="bg-[#0b3d1d] text-white rounded-lg px-3 py-2 font-semibold cursor-pointer disabled:opacity-60">{entry.locating ? "Locating..." : "Share My Location"}</button>
                    <button type="button" onClick={() => update(entry.id, { showTown: true })} className="border border-[#0b3d1d] text-[#0b3d1d] rounded-lg px-3 py-2 font-semibold cursor-pointer">Enter Town / Area</button>
                  </div>
                  {entry.error && <p className="text-amber-800" role="status">{entry.error}</p>}
                  {entry.showTown && <div className="space-y-2">
                    <form onSubmit={(event) => { event.preventDefault(); choose(entry); }} className="flex gap-2">
                      <input aria-label="Town or area" value={entry.town} onChange={(event) => update(entry.id, { town: event.target.value })} placeholder="Town / Area" className="min-w-0 flex-1 rounded-lg border border-gray-300 px-2 py-1.5" />
                      <button type="submit" className="rounded-lg bg-[#0b3d1d] px-3 py-1.5 text-white cursor-pointer">Find</button>
                    </form>
                    <div className="flex flex-wrap gap-1.5">{INITIAL_CLINIC_LOCATIONS.map((item) => <button key={item.id} type="button" onClick={() => choose(entry, item.town)} className="rounded-full border border-[#0b3d1d] px-2 py-1 text-[#0b3d1d] cursor-pointer">{item.town}</button>)}</div>
                  </div>}
                </>}
                {branch && <div className="rounded-xl border-2 border-[#25D366] bg-white p-3 space-y-2">
                  <p className="text-[10px] font-black tracking-wide text-[#0b3d1d]">{entry.channel === "appointments" ? "NEAREST CLINIC" : "NEAREST CENTRE"}</p>
                  <p className="font-bold text-[#0b3d1d]">{branch.name}</p>
                  <p>{branch.building}<br />{branch.address}</p>
                  {entry.distance !== undefined && <p>{entry.distance.toFixed(1)} km {language === "sw" ? "kwa makadirio" : "approx. distance"}</p>}
                  <span className={`inline-block rounded-full px-2 py-1 font-semibold ${openNow(branch, now) ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-700"}`}>{openNow(branch, now) ? "Open Now" : "Closed Now"}</span>
                  <p>{branch.workingHours}</p>
                  <a href={buildWhatsAppHandoverUrl(branch, entry.channel, entry.text)} target="_blank" rel="noopener noreferrer" className="block rounded-lg bg-[#25D366] px-3 py-2 text-center font-bold text-[#0b3d1d]">Continue on WhatsApp ({branch.town})</a>
                  <button type="button" onClick={() => update(entry.id, { branchId: undefined, distance: undefined, showTown: true })} className="text-[#0b3d1d] underline cursor-pointer">{language === "sw" ? "Chagua tawi lingine" : "Choose another branch"}</button>
                </div>}
              </div>
            </React.Fragment>;
          })}
        </div>
        <form onSubmit={send} className="p-2.5 bg-white border-t border-gray-100 flex items-center gap-2">
          <input type="text" aria-label="Chat message" placeholder={channel === "appointments" ? "Type to book appointment..." : "Ask about a remedy..."} value={message} onChange={(event) => setMessage(event.target.value)} className="flex-1 min-w-0 text-xs px-3 py-2 border border-gray-200 rounded-full outline-none focus:border-emerald-600" />
          <button type="submit" aria-label="Send message" className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 shadow-sm cursor-pointer"><Send className="w-4 h-4 ml-0.5" /></button>
        </form>
      </div>}
      <div className="flex items-center gap-2 pointer-events-auto">
        {!isOpen && <button type="button" onClick={() => setIsOpen(true)} className="bg-white text-gray-800 text-xs font-medium px-3 py-1.5 rounded-lg shadow-md border border-gray-100 cursor-pointer hidden sm:block">Need Help? <strong>Chat with us</strong></button>}
        <button type="button" onClick={() => setIsOpen(!isOpen)} className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-105 transition-all cursor-pointer" aria-label="Open Nature Vital chat"><MessageCircle className="w-7 h-7 fill-white" /></button>
      </div>
    </div>
  );
}
