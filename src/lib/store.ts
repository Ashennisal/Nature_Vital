import { INITIAL_PRODUCTS, INITIAL_CATEGORIES, INITIAL_FAQS, ProductType, CategoryType } from "./initialData";
import fs from "fs";
import path from "path";

export interface OrderItemType {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface OrderType {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  deliveryAddress: string;
  city: string;
  paymentMethod: string;
  paymentStatus: "PENDING" | "PAID" | "FAILED";
  orderStatus: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  mpesaReceipt?: string;
  totalAmount: number;
  subtotal: number;
  deliveryFee: number;
  notes?: string;
  items: OrderItemType[];
  createdAt: string;
}

export interface ConsultationType {
  id: string;
  fullName: string;
  phone: string;
  email?: string;
  age?: number;
  gender?: string;
  condition: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
  vitals?: string;
  triageNotes?: string;
  diagnosisNotes?: string;
  prescribedRemedy?: string;
  status: "PENDING" | "CONFIRMED" | "COMPLETED" | "CANCELLED";
  createdAt: string;
}

export interface InquiryType {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface FAQType {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
}

interface DataStoreSchema {
  products: ProductType[];
  categories: CategoryType[];
  orders: OrderType[];
  consultations: ConsultationType[];
  inquiries: InquiryType[];
  faqs: FAQType[];
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "store.json");

function ensureDataFile(): DataStoreSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      const initialStore: DataStoreSchema = {
        products: INITIAL_PRODUCTS,
        categories: INITIAL_CATEGORIES,
        orders: [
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
            mpesaReceipt: "QK89XZ21PT",
            totalAmount: 4800,
            subtotal: 4500,
            deliveryFee: 300,
            items: [
              {
                id: "item-1",
                productId: "prod-1",
                productName: "ClearBalance (Zero Fibroids)",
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
            customerEmail: "j.mutua@yahoo.com",
            deliveryAddress: "Kenyatta Avenue, CBD",
            city: "Nairobi",
            paymentMethod: "M-PESA",
            paymentStatus: "PENDING",
            orderStatus: "PROCESSING",
            mpesaReceipt: "QL12MM90KK",
            totalAmount: 8300,
            subtotal: 8000,
            deliveryFee: 300,
            items: [
              {
                id: "item-2",
                productId: "prod-2",
                productName: "BP Harmony (Healthy Blood Flow)",
                quantity: 1,
                unitPrice: 3500,
                totalPrice: 3500,
              },
              {
                id: "item-3",
                productId: "prod-5",
                productName: "Mengevity (Man Power & Vitality)",
                quantity: 1,
                unitPrice: 4500,
                totalPrice: 4500,
              },
            ],
            createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
          },
        ],
        consultations: [
          {
            id: "cons-1",
            fullName: "Sarah Omwenga",
            phone: "+254 733 112 233",
            email: "sarah.o@gmail.com",
            age: 36,
            gender: "Female",
            condition: "Uterine Fibroids & Pelvic Pain",
            preferredDate: "2026-10-05",
            preferredTime: "10:00 AM",
            message: "Diagnosed with multiple fibroids, looking for natural non-surgical shrinkage therapy.",
            status: "PENDING",
            createdAt: new Date(Date.now() - 3600000 * 3).toISOString(),
          },
          {
            id: "cons-2",
            fullName: "Brian Kipkorir",
            phone: "+254 701 445 566",
            email: "bkip@outlook.com",
            age: 52,
            gender: "Male",
            condition: "Type 2 Diabetes & Foot Numbness",
            preferredDate: "2026-10-06",
            preferredTime: "02:30 PM",
            message: "Need holistic herbal management for high fasting blood sugar and burning nerve pain in feet.",
            status: "CONFIRMED",
            createdAt: new Date(Date.now() - 86400000).toISOString(),
          },
        ],
        inquiries: [
          {
            id: "inq-1",
            name: "Faith Njeri",
            email: "faith.n@gmail.com",
            phone: "+254 711 223 344",
            subject: "Delivery to Nakuru town",
            message: "Hello Dr. Kitusawa, how soon can you deliver the ClearBalance and NatureFem package to Nakuru?",
            isRead: false,
            createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
          },
        ],
        faqs: INITIAL_FAQS,
      };
      fs.writeFileSync(DATA_FILE, JSON.stringify(initialStore, null, 2), "utf-8");
      return initialStore;
    }
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return {
      products: INITIAL_PRODUCTS,
      categories: INITIAL_CATEGORIES,
      orders: [],
      consultations: [],
      inquiries: [],
      faqs: INITIAL_FAQS,
    };
  }
}

function saveStore(data: DataStoreSchema) {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Failed to save data store:", err);
  }
}

export const DataStore = {
  // Products
  getProducts(): ProductType[] {
    const data = ensureDataFile();
    return data.products;
  },
  getProductBySlug(slug: string): ProductType | undefined {
    const data = ensureDataFile();
    return data.products.find((p) => p.slug === slug || p.id === slug);
  },
  saveProduct(product: Partial<ProductType> & { name: string; price: number }): ProductType {
    const data = ensureDataFile();
    const slug = product.slug || product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    
    if (product.id) {
      const idx = data.products.findIndex((p) => p.id === product.id);
      if (idx !== -1) {
        const updated: ProductType = {
          ...data.products[idx],
          ...product,
          slug,
          id: product.id,
        };
        data.products[idx] = updated;
        saveStore(data);
        return updated;
      }
    }

    const newProduct: ProductType = {
      id: "prod-" + Date.now(),
      name: product.name,
      slug,
      subtitle: product.subtitle || "",
      description: product.description || "",
      benefits: product.benefits || [],
      usageGuide: product.usageGuide || "Take 2 capsules twice daily with meals.",
      price: Number(product.price),
      originalPrice: product.originalPrice ? Number(product.originalPrice) : undefined,
      stock: product.stock !== undefined ? Number(product.stock) : 50,
      inStock: product.inStock !== undefined ? product.inStock : true,
      isFeatured: Boolean(product.isFeatured),
      isBestSeller: Boolean(product.isBestSeller),
      rating: product.rating || 5.0,
      reviewCount: product.reviewCount || 10,
      image: product.image || "https://www.naturevitalcenter.com/wp-content/uploads/2020/08/11.jpg",
      categorySlug: product.categorySlug || "womens-health",
      categoryName: product.categoryName || "General Wellness",
    };

    data.products.unshift(newProduct);
    saveStore(data);
    return newProduct;
  },
  deleteProduct(id: string): boolean {
    const data = ensureDataFile();
    const initialLen = data.products.length;
    data.products = data.products.filter((p) => p.id !== id);
    if (data.products.length !== initialLen) {
      saveStore(data);
      return true;
    }
    return false;
  },

  // Categories
  getCategories(): CategoryType[] {
    const data = ensureDataFile();
    return data.categories;
  },

  // Orders
  getOrders(): OrderType[] {
    const data = ensureDataFile();
    return data.orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },
  createOrder(orderData: Omit<OrderType, "id" | "orderNumber" | "createdAt">): OrderType {
    const data = ensureDataFile();
    const orderNumber = "NV-" + Math.floor(10000 + Math.random() * 90000);
    const newOrder: OrderType = {
      ...orderData,
      id: "ord-" + Date.now(),
      orderNumber,
      createdAt: new Date().toISOString(),
    };
    data.orders.unshift(newOrder);
    saveStore(data);
    return newOrder;
  },
  updateOrderStatus(orderId: string, orderStatus: OrderType["orderStatus"], paymentStatus?: OrderType["paymentStatus"]): OrderType | null {
    const data = ensureDataFile();
    const order = data.orders.find((o) => o.id === orderId || o.orderNumber === orderId);
    if (order) {
      order.orderStatus = orderStatus;
      if (paymentStatus) {
        order.paymentStatus = paymentStatus;
      }
      saveStore(data);
      return order;
    }
    return null;
  },

  // Consultations
  getConsultations(): ConsultationType[] {
    const data = ensureDataFile();
    return data.consultations.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },
  createConsultation(consultationData: Omit<ConsultationType, "id" | "status" | "createdAt">): ConsultationType {
    const data = ensureDataFile();
    const newConsultation: ConsultationType = {
      ...consultationData,
      id: "cons-" + Date.now(),
      status: "PENDING",
      createdAt: new Date().toISOString(),
    };
    data.consultations.unshift(newConsultation);
    saveStore(data);
    return newConsultation;
  },
  updateConsultationStatus(id: string, status: ConsultationType["status"]): ConsultationType | null {
    const data = ensureDataFile();
    const item = data.consultations.find((c) => c.id === id);
    if (item) {
      item.status = status;
      saveStore(data);
      return item;
    }
    return null;
  },

  // Inquiries
  getInquiries(): InquiryType[] {
    const data = ensureDataFile();
    return data.inquiries.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  },
  createInquiry(inquiryData: Omit<InquiryType, "id" | "isRead" | "createdAt">): InquiryType {
    const data = ensureDataFile();
    const newInquiry: InquiryType = {
      ...inquiryData,
      id: "inq-" + Date.now(),
      isRead: false,
      createdAt: new Date().toISOString(),
    };
    data.inquiries.unshift(newInquiry);
    saveStore(data);
    return newInquiry;
  },
  markInquiryRead(id: string): boolean {
    const data = ensureDataFile();
    const item = data.inquiries.find((i) => i.id === id);
    if (item) {
      item.isRead = true;
      saveStore(data);
      return true;
    }
    return false;
  },

  // FAQs
  getFAQs(): FAQType[] {
    const data = ensureDataFile();
    return data.faqs.sort((a, b) => a.order - b.order);
  },
  saveFAQ(faq: Partial<FAQType> & { question: string; answer: string }): FAQType {
    const data = ensureDataFile();
    if (faq.id) {
      const idx = data.faqs.findIndex((f) => f.id === faq.id);
      if (idx !== -1) {
        data.faqs[idx] = { ...data.faqs[idx], ...faq } as FAQType;
        saveStore(data);
        return data.faqs[idx];
      }
    }
    const newFAQ: FAQType = {
      id: "faq-" + Date.now(),
      question: faq.question,
      answer: faq.answer,
      category: faq.category || "General",
      order: faq.order || data.faqs.length + 1,
    };
    data.faqs.push(newFAQ);
    saveStore(data);
    return newFAQ;
  },
  deleteFAQ(id: string): boolean {
    const data = ensureDataFile();
    const initLen = data.faqs.length;
    data.faqs = data.faqs.filter((f) => f.id !== id);
    if (data.faqs.length !== initLen) {
      saveStore(data);
      return true;
    }
    return false;
  },

  // Dashboard Summary
  getStats() {
    const data = ensureDataFile();
    const totalSales = data.orders
      .filter((o) => o.paymentStatus === "PAID" || o.orderStatus === "DELIVERED")
      .reduce((sum, o) => sum + o.totalAmount, 0);
    const pendingOrders = data.orders.filter((o) => o.orderStatus === "PENDING" || o.orderStatus === "PROCESSING").length;
    const pendingConsultations = data.consultations.filter((c) => c.status === "PENDING").length;
    const unreadInquiries = data.inquiries.filter((i) => !i.isRead).length;

    return {
      totalProducts: data.products.length,
      totalOrders: data.orders.length,
      totalSales,
      pendingOrders,
      pendingConsultations,
      unreadInquiries,
      recentOrders: data.orders.slice(0, 5),
      recentConsultations: data.consultations.slice(0, 5),
    };
  },
};
