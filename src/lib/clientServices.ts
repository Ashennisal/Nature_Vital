import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_FAQS, ProductType, CategoryType } from "./initialData";
import { OrderType, ConsultationType, InquiryType, FAQType } from "./store";
export type { OrderType, ConsultationType, InquiryType, FAQType };

export interface ClinicSettingsType {
  registrationNumber: string;
  whatsappNumber: string;
  whatsappAppointments: string;
  whatsappAppointmentsLabel: string;
  whatsappEnquiries: string;
  whatsappEnquiriesLabel: string;
  phone1: string;
  phone2: string;
  email: string;
  address: string;
  workingHours: string;
}

export interface ClinicLocationType {
  id: string;
  town: string;
  name: string;
  building: string;
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  workingHours: string;
  mapEmbedUrl: string;
  mapDirectionsUrl: string;
  isHeadquarters: boolean;
}

export interface HeroSlideType {
  id: string;
  image: string;
  alt: string;
  caption: string;
}

export interface HeroPhilosophyContentType {
  scriptSubtitle: string;
  heading: string;
  paragraph1: string;
  paragraph2: string;
  pillars: string[];
  slides: HeroSlideType[];
}

export const INITIAL_HERO_PHILOSOPHY_CONTENT: HeroPhilosophyContentType = {
  scriptSubtitle: "You Are What You Eat",
  heading: "The Essence of Our Healing Philosophy",
  paragraph1:
    "We are certified Natural Medicine Practitioners (Reg. No: {{regNo}}), dedicated to holistic human health and healing. At Nature Vital Wellness Centre, we are more than just practitioners — we are healers, nutritionists, and wellness guides united by a shared belief: the human body is divinely designed to heal itself when supported with the right natural tools.",
  paragraph2:
    "Our clinic was born from a deep calling to return to the wisdom of the earth and provide effective, side-effect-free alternatives in a world overwhelmed by synthetic solutions.",
  pillars: [
    "Over 72+ clinically-proven botanical herbal formulations",
    "Personalized consultations led by Dr. Simon Kitusawa",
    "Non-invasive dissolution of fibroids, cysts & metabolic balancing",
  ],
  slides: [
    {
      id: "slide-1",
      image: "/images/bottles.png",
      alt: "Nature Vital Natural Remedies Cluster",
      caption: "100% Organic Formulations",
    },
    {
      id: "slide-2",
      image: "/images/remedies_cluster.png",
      alt: "Botanical Herbal Extracts",
      caption: "Clinically Proven Natural Therapies",
    },
    {
      id: "slide-3",
      image: "/images/products/nature-super-detox-amazing-body-fitness.png",
      alt: "Complete Body Detox & Cellular Vitality",
      caption: "Root-Cause Cellular Healing",
    },
  ],
};

/**
 * Compresses and resizes an uploaded image in the browser so it stays
 * compact enough for localStorage / database storage while preserving
 * transparency for PNG/WebP files.
 */
export function compressImageToDataUrl(
  file: File,
  maxDimension = 900,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image file"));
    reader.onload = (event) => {
      const src = event.target?.result as string;
      if (!src) {
        reject(new Error("Empty image data"));
        return;
      }

      const img = new window.Image();
      img.onerror = () => resolve(src);
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width || 1, img.height || 1));
        const targetWidth = Math.max(1, Math.round(img.width * scale));
        const targetHeight = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement("canvas");
        canvas.width = targetWidth;
        canvas.height = targetHeight;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(src);
          return;
        }

        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
        // Use webp when supported to preserve transparency at much smaller file size
        const mimeType = file.type === "image/jpeg" || file.type === "image/jpg" ? "image/jpeg" : "image/webp";
        const compressed = canvas.toDataURL(mimeType, quality);
        resolve(compressed.length < src.length ? compressed : src);
      };
      img.src = src;
    };
    reader.readAsDataURL(file);
  });
}

const STORAGE_KEYS = {
  PRODUCTS: "nv_products",
  ORDERS: "nv_orders",
  CONSULTATIONS: "nv_consultations",
  INQUIRIES: "nv_inquiries",
  FAQS: "nv_faqs",
  CLINIC_SETTINGS: "nv_clinic_settings",
  LOCATIONS: "nv_locations",
  CATEGORIES: "nv_categories",
  STAFF_USERS: "nv_staff_users",
  HERO_PHILOSOPHY: "nv_hero_philosophy",
};

export interface StaffUserRecord {
  id: string;
  name: string;
  email: string;
  username: string;
  role: "admin" | "doctor" | "nurse" | "pharmacy" | "receptionist";
  title?: string;
  createdAt: string;
}

export const INITIAL_STAFF_USERS: StaffUserRecord[] = [
  {
    id: "user-1",
    name: "Dr. Simon Kitusawa",
    email: "doctor@clinic.com",
    username: "doctor",
    role: "doctor",
    title: "Medical Director & Naturopath",
    createdAt: "2026-01-10T08:00:00.000Z",
  },
  {
    id: "user-2",
    name: "Nurse Mary",
    email: "nurse@clinic.com",
    username: "nurse",
    role: "nurse",
    title: "Senior Triage Nurse / Receptionist",
    createdAt: "2026-01-15T08:00:00.000Z",
  },
  {
    id: "user-3",
    name: "Pharmacist David",
    email: "pharmacy@clinic.com",
    username: "pharmacy",
    role: "pharmacy",
    title: "Head of Dispensary",
    createdAt: "2026-02-01T08:00:00.000Z",
  },
  {
    id: "user-4",
    name: "Dr. Admin User",
    email: "admin@clinic.com",
    username: "admin",
    role: "admin",
    title: "Clinic System Administrator",
    createdAt: "2026-01-01T08:00:00.000Z",
  },
];

export const INITIAL_CLINIC_SETTINGS: ClinicSettingsType = {
  registrationNumber: "PVT-KDS97JEY",
  whatsappNumber: "254757590590",
  whatsappAppointments: "254757590590",
  whatsappAppointmentsLabel: "Book Appointment Desk (+254 757 590 590)",
  whatsappEnquiries: "254721488888",
  whatsappEnquiriesLabel: "General Remedy & Treatment Inquiries (+254 721 488 888)",
  phone1: "+254 757 590 590",
  phone2: "+254 721 488 888",
  email: "info@naturevitalcenter.com",
  address: "Connection Plaza 1st Floor, Hotel Connections, Mombasa Road, Mlolongo, Kenya",
  workingHours: "Mon - Sat: 8:00 AM – 6:00 PM",
};

export const INITIAL_CLINIC_LOCATIONS: ClinicLocationType[] = [
  {
    id: "loc-1",
    town: "Nairobi CBD",
    name: "Nature Vital Nairobi Consultation Centre",
    building: "KCS House, 2nd Floor",
    address: "Mama Ngina Street, Nairobi CBD, Kenya",
    phone: "+254 727 330 332",
    whatsapp: "254727330332",
    email: "nairobi@naturevitalcenter.com",
    workingHours: "Mon - Sat: 8:00 AM – 6:00 PM | Sun: 2:00 PM – 6:00 PM",
    mapEmbedUrl: "https://maps.google.com/maps?q=-1.2848333,36.8234722&t=&z=16&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl: "https://maps.app.goo.gl/UXjTukdUe5aUckWMA",
    isHeadquarters: false,
  },
  {
    id: "loc-2",
    town: "Mlolongo",
    name: "Nature Vital Main Consultation & Wellness Centre (Headquarters)",
    building: "Connection Plaza 1st Floor, Hotel Connections",
    address: "Mombasa Road, Mlolongo, Kenya",
    phone: "+254 721 488 888",
    whatsapp: "254721488888",
    email: "info@naturevitalcenter.com",
    workingHours: "Mon - Sat: 8:00 AM – 6:00 PM | Sun: 2:00 PM – 6:00 PM",
    mapEmbedUrl: "https://maps.google.com/maps?q=Mlolongo%20Connection%20Plaza%20Kenya&t=&z=14&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl: "https://maps.google.com/?q=Mlolongo+Connection+Plaza+Kenya",
    isHeadquarters: true,
  },
  {
    id: "loc-3",
    town: "Machakos",
    name: "Machakos Consultation Hub",
    building: "Asante House, 1st Floor, Room 4",
    address: "Opposite Susu Center, Machakos Town, Kenya",
    phone: "+254 727 122 922",
    whatsapp: "254727122922",
    email: "machakos@naturevitalcenter.com",
    workingHours: "Mon - Fri: 8:00 AM – 6:00 PM | Sat: 8:00 AM – 2:00 PM | Sun: Closed",
    mapEmbedUrl: "https://maps.google.com/maps?q=Machakos%20Asante%20House%20Kenya&t=&z=14&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl: "https://maps.google.com/?q=Machakos+Town+Asante+House+Kenya",
    isHeadquarters: false,
  },
  {
    id: "loc-4",
    town: "Matuu",
    name: "Matuu Wellness & Remedy Point",
    building: "MB Plaza, 1st Floor, Room D-6",
    address: "Above Co-operative Bank, Matuu Town, Kenya",
    phone: "+254 723 737 797",
    whatsapp: "254723737797",
    email: "matuu@naturevitalcenter.com",
    workingHours: "Mon - Fri: 8:00 AM – 6:00 PM | Sat: 8:00 AM – 2:00 PM | Sun: Closed",
    mapEmbedUrl: "https://maps.google.com/maps?q=Matuu%20MB%20Plaza%20Kenya&t=&z=14&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl: "https://maps.google.com/?q=Matuu+MB+Plaza+Kenya",
    isHeadquarters: false,
  },
  {
    id: "loc-5",
    town: "Wote",
    name: "Wote Town Consultation Centre",
    building: "Makueni Plaza, 2nd Floor",
    address: "Main Highway, Wote Town, Makueni County, Kenya",
    phone: "+254 727 994 992",
    whatsapp: "254727994992",
    email: "wote@naturevitalcenter.com",
    workingHours: "Mon - Fri: 8:00 AM – 6:00 PM | Sat: 8:00 AM – 2:00 PM | Sun: Closed",
    mapEmbedUrl: "https://maps.google.com/maps?q=Wote%20Town%20Makueni%20Kenya&t=&z=14&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl: "https://maps.google.com/?q=Wote+Town+Makueni+Kenya",
    isHeadquarters: false,
  },
  {
    id: "loc-6",
    town: "Emali",
    name: "Emali Wellness Point",
    building: "Highway Towers, Ground Floor",
    address: "Mombasa-Nairobi Highway Junction, Emali, Kenya",
    phone: "+254 726 112 222",
    whatsapp: "254726112222",
    email: "emali@naturevitalcenter.com",
    workingHours: "Mon - Fri: 8:00 AM – 6:00 PM | Sat: 8:00 AM – 2:00 PM | Sun: Closed",
    mapEmbedUrl: "https://maps.google.com/maps?q=Emali%20Town%20Kenya&t=&z=14&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl: "https://maps.google.com/?q=Emali+Town+Kenya",
    isHeadquarters: false,
  },
  {
    id: "loc-7",
    town: "Makindu",
    name: "Makindu Natural Health Hub",
    building: "Railway Commercial Complex, Room 12",
    address: "Near Makindu Sikh Temple, Mombasa Road, Makindu, Kenya",
    phone: "+254 143 555 505",
    whatsapp: "254143555505",
    email: "makindu@naturevitalcenter.com",
    workingHours: "Mon - Fri: 8:00 AM – 6:00 PM | Sat: 8:00 AM – 2:00 PM | Sun: Closed",
    mapEmbedUrl: "https://maps.google.com/maps?q=Makindu%20Town%20Kenya&t=&z=14&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl: "https://maps.google.com/?q=Makindu+Town+Kenya",
    isHeadquarters: false,
  },
  {
    id: "loc-8",
    town: "Tala",
    name: "Tala Health & Vitality Centre",
    building: "Kangundo Plaza, 1st Floor",
    address: "Main Market Road, Tala Town, Machakos County, Kenya",
    phone: "+254 143 555 510",
    whatsapp: "254143555510",
    email: "tala@naturevitalcenter.com",
    workingHours: "Mon - Fri: 8:00 AM – 6:00 PM | Sat: 8:00 AM – 2:00 PM | Sun: Closed",
    mapEmbedUrl: "https://maps.google.com/maps?q=Tala%20Town%20Kangundo%20Kenya&t=&z=14&ie=UTF8&iwloc=&output=embed",
    mapDirectionsUrl: "https://maps.google.com/?q=Tala+Town+Kangundo+Kenya",
    isHeadquarters: false,
  },
];

const INITIAL_ORDERS: OrderType[] = [
  {
    id: "ord-101",
    orderNumber: "NV-84920",
    customerName: "Alice Kamau",
    customerPhone: "+254 712 345 678",
    customerEmail: "alice.k@gmail.com",
    deliveryAddress: "Westlands, Ring Road Park, Apt 4B",
    city: "Nairobi",
    paymentMethod: "M-PESA",
    paymentStatus: "PAID",
    orderStatus: "DELIVERED",
    mpesaReceipt: "QKD8938210",
    totalAmount: 4800,
    subtotal: 4500,
    deliveryFee: 300,
    items: [
      {
        id: "item-1",
        productId: "1",
        productName: "ClearBalance (Zero Fibroids & Hormonal Balance)",
        quantity: 1,
        unitPrice: 4500,
        totalPrice: 4500,
      },
    ],
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: "ord-102",
    orderNumber: "NV-84921",
    customerName: "Joseph Mutua",
    customerPhone: "+254 722 987 654",
    deliveryAddress: "Nyali Links Road, Near Cinemax",
    city: "Mombasa",
    paymentMethod: "M-PESA",
    paymentStatus: "PAID",
    orderStatus: "PROCESSING",
    mpesaReceipt: "QKX7721903",
    totalAmount: 8300,
    subtotal: 7800,
    deliveryFee: 500,
    items: [
      {
        id: "item-2",
        productId: "2",
        productName: "BP Harmony (Healthy Blood Flow & Hypertension Relief)",
        quantity: 2,
        unitPrice: 3900,
        totalPrice: 7800,
      },
    ],
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
];

const INITIAL_CONSULTATIONS: ConsultationType[] = [
  {
    id: "cons-1",
    fullName: "Sarah Omwenga",
    phone: "+254 733 112 233",
    email: "sarah.o@gmail.com",
    age: 34,
    gender: "Female",
    condition: "Uterine Fibroids & Pelvic Pain",
    preferredDate: "2026-10-15",
    preferredTime: "10:00 AM",
    message: "Diagnosed with multiple intramural fibroids (4cm & 6cm). Seeking natural dissolution without surgical intervention.",
    vitals: "BP: 120/80 mmHg | Pulse: 72 bpm | Temp: 36.8°C | Weight: 68 kg",
    triageNotes: "Patient has had lower abdominal discomfort for 4 months. Normal BP.",
    status: "PENDING",
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: "cons-2",
    fullName: "Brian Kipkorir",
    phone: "+254 701 445 566",
    email: "brian.k@gmail.com",
    age: 48,
    gender: "Male",
    condition: "Type 2 Diabetes & Foot Numbness",
    preferredDate: "2026-10-15",
    preferredTime: "11:30 AM",
    message: "Fasting blood sugar 11.2 mmol/L. Frequent urination and peripheral tingling in toes.",
    vitals: "BP: 135/85 mmHg | Pulse: 78 bpm | Temp: 36.6°C | Weight: 84 kg",
    triageNotes: "High fasting blood sugar. Recommended urgent natural herbal regulation.",
    status: "PENDING",
    createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
  },
  {
    id: "cons-3",
    fullName: "Grace Wanjiku",
    phone: "+254 722 889 900",
    email: "grace.w@yahoo.com",
    age: 41,
    gender: "Female",
    condition: "Hypertension & Stress Insomnia",
    vitals: "BP: 145/92 mmHg | Pulse: 82 bpm | Temp: 37.0°C | Weight: 72 kg",
    diagnosisNotes: "Essential hypertension grade 1. Prescribed BP Harmony natural herbal formula with calming herbal infusion.",
    prescribedRemedy: "BP Harmony (2 caps twice daily before meals) + Calming Herbal Tea",
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

const INITIAL_INQUIRIES: InquiryType[] = [
  {
    id: "inq-1",
    name: "Dr. Grace Nyambura",
    email: "g.nyambura@knh.or.ke",
    phone: "+254 722 000 111",
    subject: "Bulk Organic Clinic Supplies",
    message: "Inquiring about clinical partnerships and wholesale delivery of ClearBalance & Glucoherb for patient wellness support in Nakuru.",
    isRead: false,
    createdAt: new Date().toISOString(),
  },
];

// Helper to safely access localStorage
function getItem<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent("naturevital_data_updated", { detail: { key, value } }));
  } catch (e) {
    console.error("Storage write error", e);
  }
}

export function formatGoogleMapsEmbedUrl(rawUrl: string | undefined, addressFallback: string): string {
  const fallback = `https://maps.google.com/maps?q=${encodeURIComponent(
    addressFallback.trim() || "Nairobi CBD Kenya"
  )}&t=&z=14&ie=UTF8&iwloc=&output=embed`;

  if (!rawUrl || !rawUrl.trim()) return fallback;
  const url = rawUrl.trim();

  // Already a valid iframe embed URL
  if (url.includes("output=embed") || url.includes("/maps/embed")) {
    return url;
  }

  // Case 1: Standard place URL e.g. https://www.google.com/maps/place/Galle+Fort.../@6.02503...
  if (url.includes("/maps/place/")) {
    const match = url.match(/\/maps\/place\/([^/@?]+)/);
    if (match && match[1]) {
      const placeName = decodeURIComponent(match[1].replace(/\+/g, " "));
      return `https://maps.google.com/maps?q=${encodeURIComponent(placeName)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
    }
  }

  // Case 2: URL with coordinates @lat,lng
  const coordMatch = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (coordMatch) {
    return `https://maps.google.com/maps?q=${coordMatch[1]},${coordMatch[2]}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  }

  // Case 3: URL with query parameter ?q=
  if (url.includes("q=")) {
    try {
      const parsed = new URL(url);
      const q = parsed.searchParams.get("q");
      if (q) {
        return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
      }
    } catch {}
  }

  return fallback;
}

export function formatGoogleMapsDirectionsUrl(rawUrl: string | undefined, addressFallback: string): string {
  if (rawUrl && rawUrl.startsWith("http")) return rawUrl;
  return `https://maps.google.com/?q=${encodeURIComponent(
    addressFallback.trim() || "Nairobi Kenya"
  )}`;
}

export const ClientServices = {
  // Products
  getProducts(): ProductType[] {
    return getItem<ProductType[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS);
  },
  saveProduct(product: Partial<ProductType>): ProductType {
    const list = this.getProducts();
    let updated: ProductType;
    if (product.id) {
      const idx = list.findIndex((p) => p.id === product.id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...product } as ProductType;
        updated = list[idx];
      } else {
        updated = { ...product, id: `prod-${Date.now()}` } as ProductType;
        list.unshift(updated);
      }
    } else {
      updated = {
        ...product,
        id: `prod-${Date.now()}`,
        slug: (product.name || "remedy").toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        rating: 4.9,
        reviewCount: 12,
      } as ProductType;
      list.unshift(updated);
    }
    setItem(STORAGE_KEYS.PRODUCTS, list);
    return updated;
  },
  deleteProduct(id: string): boolean {
    const list = this.getProducts().filter((p) => p.id !== id);
    setItem(STORAGE_KEYS.PRODUCTS, list);
    return true;
  },

  // Orders
  getOrders(): OrderType[] {
    return getItem<OrderType[]>(STORAGE_KEYS.ORDERS, INITIAL_ORDERS);
  },
  createOrder(orderData: Partial<OrderType>): OrderType {
    const list = this.getOrders();
    const newOrder: OrderType = {
      id: `ord-${Date.now()}`,
      orderNumber: `NV-${Math.floor(10000 + Math.random() * 90000)}`,
      customerName: orderData.customerName || "Customer",
      customerPhone: orderData.customerPhone || "",
      customerEmail: orderData.customerEmail || "",
      deliveryAddress: orderData.deliveryAddress || "",
      city: orderData.city || "Nairobi",
      paymentMethod: orderData.paymentMethod || "M-PESA",
      paymentStatus: (orderData.paymentStatus as any) || "PAID",
      orderStatus: "PENDING",
      mpesaReceipt: orderData.mpesaReceipt || `QK${Math.floor(1000000 + Math.random() * 9000000)}`,
      totalAmount: orderData.totalAmount || 0,
      subtotal: orderData.subtotal || 0,
      deliveryFee: orderData.deliveryFee || 300,
      items: orderData.items || [],
      createdAt: new Date().toISOString(),
    };
    list.unshift(newOrder);
    setItem(STORAGE_KEYS.ORDERS, list);
    return newOrder;
  },
  updateOrderStatus(orderId: string, orderStatus: string, paymentStatus?: string): boolean {
    const list = this.getOrders();
    const idx = list.findIndex((o) => o.id === orderId);
    if (idx !== -1) {
      list[idx].orderStatus = orderStatus as any;
      if (paymentStatus) list[idx].paymentStatus = paymentStatus as any;
      setItem(STORAGE_KEYS.ORDERS, list);
      return true;
    }
    return false;
  },

  // Consultations
  getConsultations(): ConsultationType[] {
    return getItem<ConsultationType[]>(STORAGE_KEYS.CONSULTATIONS, INITIAL_CONSULTATIONS);
  },
  createConsultation(data: Partial<ConsultationType>): ConsultationType {
    const list = this.getConsultations();
    const newCons: ConsultationType = {
      id: `cons-${Date.now()}`,
      fullName: data.fullName || "Patient",
      phone: data.phone || "",
      email: data.email || "",
      condition: data.condition || "General Health Consultation",
      age: data.age,
      gender: data.gender,
      preferredDate: data.preferredDate,
      preferredTime: data.preferredTime,
      message: data.message,
      status: "PENDING",
      createdAt: new Date().toISOString(),
    };
    list.unshift(newCons);
    setItem(STORAGE_KEYS.CONSULTATIONS, list);
    return newCons;
  },
  updateConsultationStatus(id: string, status: string): boolean {
    const list = this.getConsultations();
    const idx = list.findIndex((c) => c.id === id);
    if (idx !== -1) {
      list[idx].status = status as any;
      setItem(STORAGE_KEYS.CONSULTATIONS, list);
      return true;
    }
    return false;
  },
  updateConsultation(id: string, data: Partial<ConsultationType>): boolean {
    const list = this.getConsultations();
    const idx = list.findIndex((c) => c.id === id);
    if (idx !== -1) {
      list[idx] = { ...list[idx], ...data };
      setItem(STORAGE_KEYS.CONSULTATIONS, list);
      return true;
    }
    return false;
  },

  // Inquiries
  getInquiries(): InquiryType[] {
    return getItem<InquiryType[]>(STORAGE_KEYS.INQUIRIES, INITIAL_INQUIRIES);
  },
  createInquiry(data: Partial<InquiryType>): InquiryType {
    const list = this.getInquiries();
    const newInq: InquiryType = {
      id: `inq-${Date.now()}`,
      name: data.name || "Visitor",
      email: data.email || "",
      phone: data.phone || "",
      subject: data.subject || "General Inquiry",
      message: data.message || "",
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    list.unshift(newInq);
    setItem(STORAGE_KEYS.INQUIRIES, list);
    return newInq;
  },
  markInquiryRead(id: string): boolean {
    const list = this.getInquiries();
    const idx = list.findIndex((i) => i.id === id);
    if (idx !== -1) {
      list[idx].isRead = true;
      setItem(STORAGE_KEYS.INQUIRIES, list);
      return true;
    }
    return false;
  },

  // FAQs
  getFaqs(): FAQType[] {
    return getItem<FAQType[]>(STORAGE_KEYS.FAQS, INITIAL_FAQS);
  },
  saveFaq(faq: Partial<FAQType>): FAQType {
    const list = this.getFaqs();
    let updated: FAQType;
    if (faq.id) {
      const idx = list.findIndex((f) => f.id === faq.id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...faq } as FAQType;
        updated = list[idx];
      } else {
        updated = { ...faq, id: `faq-${Date.now()}` } as FAQType;
        list.push(updated);
      }
    } else {
      updated = {
        ...faq,
        id: `faq-${Date.now()}`,
        order: list.length + 1,
      } as FAQType;
      list.push(updated);
    }
    setItem(STORAGE_KEYS.FAQS, list);
    return updated;
  },
  deleteFaq(id: string): boolean {
    const list = this.getFaqs().filter((f) => f.id !== id);
    setItem(STORAGE_KEYS.FAQS, list);
    return true;
  },

  // Clinic Settings & Contact (WhatsApp, Phones, Address)
  getClinicSettings(): ClinicSettingsType {
    const saved = getItem<ClinicSettingsType>(STORAGE_KEYS.CLINIC_SETTINGS, INITIAL_CLINIC_SETTINGS);
    return { ...INITIAL_CLINIC_SETTINGS, ...saved };
  },
  saveClinicSettings(settings: Partial<ClinicSettingsType>): ClinicSettingsType {
    const current = this.getClinicSettings();
    const updated: ClinicSettingsType = { ...current, ...settings };
    setItem(STORAGE_KEYS.CLINIC_SETTINGS, updated);
    return updated;
  },

  // Clinic Locations & Maps
  getLocations(): ClinicLocationType[] {
    const saved = getItem<ClinicLocationType[]>(STORAGE_KEYS.LOCATIONS, INITIAL_CLINIC_LOCATIONS);
    let listToUse: ClinicLocationType[];

    if (!saved || !Array.isArray(saved) || saved.length === 0) {
      listToUse = INITIAL_CLINIC_LOCATIONS;
    } else {
      const requiredTowns = [
        "Nairobi CBD",
        "Mlolongo",
        "Machakos",
        "Matuu",
        "Wote",
        "Emali",
        "Makindu",
        "Tala",
      ];

      const missingAny = requiredTowns.some(
        (t) => !saved.some((s) => s.town.toLowerCase().includes(t.toLowerCase().replace(" cbd", "")))
      );

      if (missingAny || saved.length < INITIAL_CLINIC_LOCATIONS.length) {
        const extraCustom = saved.filter(
          (s) =>
            !INITIAL_CLINIC_LOCATIONS.some(
              (init) =>
                init.id === s.id ||
                init.town.toLowerCase() === s.town.toLowerCase()
            )
        );
        listToUse = [...INITIAL_CLINIC_LOCATIONS, ...extraCustom];
      } else {
        listToUse = saved;
      }
    }

    const hasOldNairobiAddress = Array.isArray(saved) && saved.some(
      (location) => location.id === "loc-1" &&
        /information house/i.test(`${location.building || ""} ${location.address || ""}`)
    );
    if (hasOldNairobiAddress) {
      listToUse = listToUse.map((location) =>
        location.id === "loc-1" ? { ...INITIAL_CLINIC_LOCATIONS[0] } : location
      );
      setItem(STORAGE_KEYS.LOCATIONS, listToUse);
    }

    // Sanitize embed URLs and town names
    return listToUse.map((l) => {
      const fallbackText = `${l.building || ""} ${l.address || ""} ${l.town || ""}`.trim();
      return {
        ...l,
        town: l.town ? l.town.charAt(0).toUpperCase() + l.town.slice(1) : l.town,
        mapEmbedUrl: formatGoogleMapsEmbedUrl(l.mapEmbedUrl, fallbackText),
        mapDirectionsUrl: formatGoogleMapsDirectionsUrl(l.mapDirectionsUrl, fallbackText),
      };
    });
  },
  saveLocation(location: Partial<ClinicLocationType>): ClinicLocationType {
    const list = this.getLocations();
    let updated: ClinicLocationType;

    const fallbackAddr = `${location.building || ""} ${location.address || ""} ${location.town || ""}`.trim();
    const sanitizedEmbedUrl = formatGoogleMapsEmbedUrl(location.mapEmbedUrl, fallbackAddr);
    const sanitizedDirectionsUrl = formatGoogleMapsDirectionsUrl(location.mapDirectionsUrl, fallbackAddr);
    const sanitizedTown = location.town
      ? location.town.charAt(0).toUpperCase() + location.town.slice(1)
      : "New Location";

    if (location.id) {
      const idx = list.findIndex((l) => l.id === location.id);
      if (idx !== -1) {
        list[idx] = {
          ...list[idx],
          ...location,
          town: sanitizedTown,
          mapEmbedUrl: sanitizedEmbedUrl,
          mapDirectionsUrl: sanitizedDirectionsUrl,
        } as ClinicLocationType;
        updated = list[idx];
      } else {
        updated = {
          ...location,
          id: `loc-${Date.now()}`,
          town: sanitizedTown,
          mapEmbedUrl: sanitizedEmbedUrl,
          mapDirectionsUrl: sanitizedDirectionsUrl,
        } as ClinicLocationType;
        list.push(updated);
      }
    } else {
      updated = {
        id: `loc-${Date.now()}`,
        town: sanitizedTown,
        name: location.name || `${sanitizedTown} Wellness Centre`,
        building: location.building || "",
        address: location.address || "",
        phone: location.phone || "+254 757 590 590 / +254 721 488 888",
        whatsapp: location.whatsapp || "254757590590",
        email: location.email || "info@naturevitalcenter.com",
        workingHours: location.workingHours || "Mon - Sat: 8:00 AM – 6:00 PM",
        mapEmbedUrl: sanitizedEmbedUrl,
        mapDirectionsUrl: sanitizedDirectionsUrl,
        isHeadquarters: Boolean(location.isHeadquarters),
      };
      list.push(updated);
    }
    setItem(STORAGE_KEYS.LOCATIONS, list);
    return updated;
  },
  deleteLocation(id: string): boolean {
    const list = this.getLocations().filter((l) => l.id !== id);
    setItem(STORAGE_KEYS.LOCATIONS, list);
    return true;
  },

  // Diseases / Categories
  getCategories(): CategoryType[] {
    return getItem<CategoryType[]>(STORAGE_KEYS.CATEGORIES, INITIAL_CATEGORIES);
  },
  saveCategory(cat: Partial<CategoryType>): CategoryType {
    const list = this.getCategories();
    let updated: CategoryType;
    if (cat.id) {
      const idx = list.findIndex((c) => c.id === cat.id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...cat } as CategoryType;
        updated = list[idx];
      } else {
        updated = { ...cat, id: `cat-${Date.now()}` } as CategoryType;
        list.push(updated);
      }
    } else {
      const slug = (cat.name || "disease").toLowerCase().replace(/[^a-z0-9]+/g, "-");
      updated = {
        id: `cat-${Date.now()}`,
        name: cat.name || "New Disease",
        slug: cat.slug || slug,
        description: cat.description || "",
        image: cat.image || "/images/categories/general-wellness.jpg",
      };
      list.push(updated);
    }
    setItem(STORAGE_KEYS.CATEGORIES, list);
    return updated;
  },
  deleteCategory(id: string): boolean {
    const list = this.getCategories().filter((c) => c.id !== id);
    setItem(STORAGE_KEYS.CATEGORIES, list);
    return true;
  },

  // Staff Users Management
  getStaffUsers(): StaffUserRecord[] {
    return getItem<StaffUserRecord[]>(STORAGE_KEYS.STAFF_USERS, INITIAL_STAFF_USERS);
  },
  saveStaffUser(user: Partial<StaffUserRecord>): StaffUserRecord {
    const list = this.getStaffUsers();
    let updated: StaffUserRecord;
    if (user.id) {
      const idx = list.findIndex((u) => u.id === user.id);
      if (idx !== -1) {
        list[idx] = { ...list[idx], ...user } as StaffUserRecord;
        updated = list[idx];
      } else {
        updated = { ...user, id: `user-${Date.now()}` } as StaffUserRecord;
        list.push(updated);
      }
    } else {
      updated = {
        id: `user-${Date.now()}`,
        name: user.name || "Staff Member",
        email: user.email || "staff@clinic.com",
        username: user.username || user.email?.split("@")[0] || "staff",
        role: user.role || "doctor",
        title: user.title || (user.role === "doctor" ? "Consulting Naturopath" : user.role === "nurse" ? "Triage Nurse" : user.role === "pharmacy" ? "Dispensary Officer" : "Clinic Administrator"),
        createdAt: new Date().toISOString(),
      };
      list.push(updated);
    }
    setItem(STORAGE_KEYS.STAFF_USERS, list);
    return updated;
  },
  deleteStaffUser(id: string): boolean {
    const list = this.getStaffUsers().filter((u) => u.id !== id);
    setItem(STORAGE_KEYS.STAFF_USERS, list);
    return true;
  },

  // Hero & Healing Philosophy Section (First Homepage Section)
  getHeroPhilosophyContent(): HeroPhilosophyContentType {
    const saved = getItem<Partial<HeroPhilosophyContentType>>(
      STORAGE_KEYS.HERO_PHILOSOPHY,
      INITIAL_HERO_PHILOSOPHY_CONTENT
    );
    const slides =
      Array.isArray(saved?.slides) && saved.slides.length > 0
        ? saved.slides
        : INITIAL_HERO_PHILOSOPHY_CONTENT.slides;
    const pillars =
      Array.isArray(saved?.pillars) && saved.pillars.length > 0
        ? saved.pillars
        : INITIAL_HERO_PHILOSOPHY_CONTENT.pillars;

    return {
      scriptSubtitle: saved?.scriptSubtitle ?? INITIAL_HERO_PHILOSOPHY_CONTENT.scriptSubtitle,
      heading: saved?.heading ?? INITIAL_HERO_PHILOSOPHY_CONTENT.heading,
      paragraph1: saved?.paragraph1 ?? INITIAL_HERO_PHILOSOPHY_CONTENT.paragraph1,
      paragraph2: saved?.paragraph2 ?? INITIAL_HERO_PHILOSOPHY_CONTENT.paragraph2,
      pillars,
      slides,
    };
  },
  saveHeroPhilosophyContent(content: HeroPhilosophyContentType): HeroPhilosophyContentType {
    const sanitizedSlides = (content.slides || []).filter((s) => s.image && s.image.trim() !== "");
    const payload: HeroPhilosophyContentType = {
      scriptSubtitle: content.scriptSubtitle.trim() || INITIAL_HERO_PHILOSOPHY_CONTENT.scriptSubtitle,
      heading: content.heading.trim() || INITIAL_HERO_PHILOSOPHY_CONTENT.heading,
      paragraph1: content.paragraph1.trim() || INITIAL_HERO_PHILOSOPHY_CONTENT.paragraph1,
      paragraph2: content.paragraph2.trim(),
      pillars: (content.pillars || []).map((p) => p.trim()).filter(Boolean),
      slides:
        sanitizedSlides.length > 0 ? sanitizedSlides : INITIAL_HERO_PHILOSOPHY_CONTENT.slides,
    };
    setItem(STORAGE_KEYS.HERO_PHILOSOPHY, payload);
    return payload;
  },
  resetHeroPhilosophyContent(): HeroPhilosophyContentType {
    setItem(STORAGE_KEYS.HERO_PHILOSOPHY, INITIAL_HERO_PHILOSOPHY_CONTENT);
    return INITIAL_HERO_PHILOSOPHY_CONTENT;
  },

  // Stats
  getStats() {
    const orders = this.getOrders();
    const consultations = this.getConsultations();
    const totalSales = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
    const pendingOrders = orders.filter((o) => o.orderStatus === "PENDING" || o.orderStatus === "PROCESSING").length;
    const pendingConsultations = consultations.filter((c) => c.status === "PENDING").length;
    return {
      totalSales,
      totalOrders: orders.length,
      pendingOrders,
      pendingConsultations,
      totalRemedies: this.getProducts().length,
      totalLocations: this.getLocations().length,
      totalDiseases: this.getCategories().length,
      totalStaff: this.getStaffUsers().length,
    };
  },
};
