"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Calendar,
  MessageSquare,
  HelpCircle,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Clock,
  Phone,
  MessageCircle,
  Search,
  LogOut,
  ShieldCheck,
  DollarSign,
  AlertCircle,
  TrendingUp,
  ArrowUpRight,
  Activity,
  Filter,
  Sparkles,
  ChevronRight,
  ChevronDown,
  RefreshCw,
  Eye,
  EyeOff,
  X,
  MapPin,
  Building2,
  Navigation,
  Globe,
  Settings,
  ExternalLink,
  Save,
  Upload,
  Image as ImageIcon,
  Printer,
  Users,
  User,
  Menu,
  Layers,
  Pill,
  Stethoscope,
  FileText,
  UserCheck,
  ClipboardList,
  Check,
  Send,
  AlertTriangle,
  Minus,
} from "lucide-react";
import { ProductType, CategoryType, INITIAL_CATEGORIES } from "@/lib/initialData";
import { OrderType, ConsultationType, InquiryType, FAQType } from "@/lib/store";
import {
  ClientServices,
  ClinicSettingsType,
  ClinicLocationType,
  StaffUserRecord,
  INITIAL_CLINIC_SETTINGS,
  HeroPhilosophyContentType,
  INITIAL_HERO_PHILOSOPHY_CONTENT,
  compressImageToDataUrl,
} from "@/lib/clientServices";
import { CanvaLetterheadSheet } from "@/components/CanvaLetterhead";

// Role & Staff Definitions
export type StaffRole = "doctor" | "nurse" | "pharmacy" | "admin";

export interface StaffUser {
  id: string;
  username: string;
  name: string;
  title: string;
  role: StaffRole;
  badgeLabel: string;
  badgeBg: string;
  badgeText: string;
  badgeBorder: string;
  avatarInitials: string;
}

const STAFF_ACCOUNTS: Record<string, StaffUser> = {
  doctor: {
    id: "staff-doc-1",
    username: "doctor",
    name: "Dr. Simon Kitusawa",
    title: "Medical Director & Naturopath",
    role: "doctor",
    badgeLabel: "Doctor",
    badgeBg: "bg-emerald-100",
    badgeText: "text-[#0b3d1d]",
    badgeBorder: "border-emerald-300",
    avatarInitials: "Dr",
  },
  "doctor@clinic.com": {
    id: "staff-doc-1",
    username: "doctor@clinic.com",
    name: "Dr. Simon Kitusawa",
    title: "Medical Director & Naturopath",
    role: "doctor",
    badgeLabel: "Doctor",
    badgeBg: "bg-emerald-100",
    badgeText: "text-[#0b3d1d]",
    badgeBorder: "border-emerald-300",
    avatarInitials: "Dr",
  },
  nurse: {
    id: "staff-nurse-1",
    username: "nurse",
    name: "Nurse Mary (Triage)",
    title: "Senior Triage Nurse",
    role: "nurse",
    badgeLabel: "Nurse",
    badgeBg: "bg-sky-100",
    badgeText: "text-sky-800",
    badgeBorder: "border-sky-300",
    avatarInitials: "RN",
  },
  "nurse@clinic.com": {
    id: "staff-nurse-1",
    username: "nurse@clinic.com",
    name: "Nurse Mary (Triage)",
    title: "Senior Triage Nurse",
    role: "nurse",
    badgeLabel: "Nurse",
    badgeBg: "bg-sky-100",
    badgeText: "text-sky-800",
    badgeBorder: "border-sky-300",
    avatarInitials: "RN",
  },
  receptionist: {
    id: "staff-nurse-1",
    username: "receptionist",
    name: "Nurse Mary (Triage)",
    title: "Reception & Triage Desk",
    role: "nurse",
    badgeLabel: "Nurse",
    badgeBg: "bg-sky-100",
    badgeText: "text-sky-800",
    badgeBorder: "border-sky-300",
    avatarInitials: "RN",
  },
  pharmacy: {
    id: "staff-pharm-1",
    username: "pharmacy",
    name: "Pharmacist David",
    title: "Head of Dispensary",
    role: "pharmacy",
    badgeLabel: "Pharmacy",
    badgeBg: "bg-amber-100",
    badgeText: "text-amber-900",
    badgeBorder: "border-amber-300",
    avatarInitials: "Rx",
  },
  "pharmacy@clinic.com": {
    id: "staff-pharm-1",
    username: "pharmacy@clinic.com",
    name: "Pharmacist David",
    title: "Head of Dispensary",
    role: "pharmacy",
    badgeLabel: "Pharmacy",
    badgeBg: "bg-amber-100",
    badgeText: "text-amber-900",
    badgeBorder: "border-amber-300",
    avatarInitials: "Rx",
  },
  admin: {
    id: "staff-admin-1",
    username: "admin",
    name: "Office Administration",
    title: "System Administrator",
    role: "admin",
    badgeLabel: "Office Admin",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-950",
    badgeBorder: "border-emerald-300",
    avatarInitials: "AD",
  },
  "admin@clinic.com": {
    id: "staff-admin-1",
    username: "admin@clinic.com",
    name: "Office Administration",
    title: "System Administrator",
    role: "admin",
    badgeLabel: "Office Admin",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-950",
    badgeBorder: "border-emerald-300",
    avatarInitials: "AD",
  },
  "admin@naturevitalcenter.com": {
    id: "staff-admin-1",
    username: "admin@naturevitalcenter.com",
    name: "Office Administration",
    title: "System Administrator",
    role: "admin",
    badgeLabel: "Office Admin",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-950",
    badgeBorder: "border-emerald-300",
    avatarInitials: "AD",
  },
};

const DEFAULT_ADMIN: StaffUser = {
  id: "staff-admin-1",
  username: "admin",
  name: "Office Administration",
  title: "System Administrator",
  role: "admin",
  badgeLabel: "Office Admin",
  badgeBg: "bg-emerald-50",
  badgeText: "text-emerald-950",
  badgeBorder: "border-emerald-300",
  avatarInitials: "AD",
};

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<StaffUser | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);

  // Active navigation tab
  const [activeTab, setActiveTab] = useState<
    | "doctor-queue"
    | "nurse-triage"
    | "pharmacy-stock"
    | "overview"
    | "diseases"
    | "products"
    | "medicines"
    | "orders"
    | "consultations"
    | "patients"
    | "patient-history"
    | "users"
    | "inquiries"
    | "faqs"
    | "locations"
    | "hero-cms"
  >("overview");

  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Data states
  const [stats, setStats] = useState<any>(null);
  const [products, setProducts] = useState<ProductType[]>([]);
  const [categories, setCategories] = useState<CategoryType[]>([]);
  const [staffUsers, setStaffUsers] = useState<StaffUserRecord[]>([]);
  const [orders, setOrders] = useState<OrderType[]>([]);
  const [consultations, setConsultations] = useState<ConsultationType[]>([]);
  const [inquiries, setInquiries] = useState<InquiryType[]>([]);
  const [faqs, setFaqs] = useState<FAQType[]>([]);
  const [locations, setLocations] = useState<ClinicLocationType[]>([]);
  const [clinicSettings, setClinicSettings] = useState<ClinicSettingsType>(INITIAL_CLINIC_SETTINGS);
  const [heroContent, setHeroContent] = useState<HeroPhilosophyContentType>(INITIAL_HERO_PHILOSOPHY_CONTENT);
  const [settingsSuccessMsg, setSettingsSuccessMsg] = useState("");
  const [heroSuccessMsg, setHeroSuccessMsg] = useState("");
  const [uploadingSlideIndex, setUploadingSlideIndex] = useState<number | null>(null);
  const [actionSuccessMsg, setActionSuccessMsg] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Filters
  const [productCategoryFilter, setProductCategoryFilter] = useState("all");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");
  const [consultationStatusFilter, setConsultationStatusFilter] = useState("all");

  // Modals
  // 1. Doctor Diagnosis Modal
  const [isDiagnosisModalOpen, setIsDiagnosisModalOpen] = useState(false);
  const [diagnosingPatient, setDiagnosingPatient] = useState<ConsultationType | null>(null);
  const [clinicalNotesInput, setClinicalNotesInput] = useState("");
  const [prescribedRemediesInput, setPrescribedRemediesInput] = useState("");
  const [dosageInstructionsInput, setDosageInstructionsInput] = useState("");
  const [diagnosisSeverity, setDiagnosisSeverity] = useState<"Mild" | "Moderate" | "Severe">("Moderate");

  // 2. Nurse Patient Intake Modal
  const [isNurseIntakeModalOpen, setIsNurseIntakeModalOpen] = useState(false);
  const [newPatientForm, setNewPatientForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    age: "",
    gender: "Female",
    condition: "",
    bp: "120/80 mmHg",
    pulse: "72 bpm",
    temp: "36.8°C",
    weight: "65 kg",
    triageNotes: "",
    preferredDate: new Date().toISOString().split("T")[0],
    preferredTime: "10:00 AM",
  });

  // 3. Product Add/Edit Modal
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<ProductType> | null>(null);

  // 4. Disease / Category Modal
  const [isDiseaseModalOpen, setIsDiseaseModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Partial<CategoryType> | null>(null);

  // 5. Staff User Management Modal
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingStaffUser, setEditingStaffUser] = useState<Partial<StaffUserRecord> | null>(null);

  // 6. Print Daily Report Modal
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // 7. Printable Prescription Modal
  const [isPrescriptionModalOpen, setIsPrescriptionModalOpen] = useState(false);
  const [selectedPrescriptionPatient, setSelectedPrescriptionPatient] = useState<ConsultationType | null>(null);

  // 8. FAQ Modal
  const [isFaqModalOpen, setIsFaqModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<Partial<FAQType> | null>(null);

  // 9. Location Modal
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [editingLocation, setEditingLocation] = useState<Partial<ClinicLocationType> | null>(null);

  // Check auth session
  useEffect(() => {
    const token = localStorage.getItem("nv_admin_token");
    const storedUser = localStorage.getItem("nv_staff_user");
    if (token) {
      setIsAuthenticated(true);
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser) as StaffUser;
          setCurrentUser(user);
          // Set initial default tab based on user role
          if (user.role === "doctor") setActiveTab("doctor-queue");
          else if (user.role === "nurse") setActiveTab("nurse-triage");
          else if (user.role === "pharmacy") setActiveTab("pharmacy-stock");
          else setActiveTab("overview");
        } catch {
          setCurrentUser(DEFAULT_ADMIN);
          setActiveTab("overview");
        }
      } else {
        setCurrentUser(DEFAULT_ADMIN);
        setActiveTab("overview");
      }
      fetchDashboardData();
    }
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoading(true);

    try {
      const emailKey = loginEmail.trim().toLowerCase();
      const validPasswords = ["password123", "Admin@NatureVital2026", "admin123", "clinic2026"];

      if (validPasswords.includes(loginPassword)) {
        const staffUser = STAFF_ACCOUNTS[emailKey] || {
          ...DEFAULT_ADMIN,
          username: emailKey || "admin",
        };

        localStorage.setItem("nv_admin_token", "mock_nv_admin_jwt_token_2026");
        localStorage.setItem("nv_staff_user", JSON.stringify(staffUser));

        setCurrentUser(staffUser);
        setIsAuthenticated(true);

        if (staffUser.role === "doctor") setActiveTab("doctor-queue");
        else if (staffUser.role === "nurse") setActiveTab("nurse-triage");
        else if (staffUser.role === "pharmacy") setActiveTab("pharmacy-stock");
        else setActiveTab("overview");

        fetchDashboardData();
      } else {
        setLoginError("Invalid password. Please enter password123 or Admin@NatureVital2026.");
      }
    } catch {
      setLoginError("Login request failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemoLogin = (roleKey: string) => {
    setLoginEmail(roleKey);
    setLoginPassword("password123");
    const staffUser = STAFF_ACCOUNTS[roleKey] || DEFAULT_ADMIN;
    localStorage.setItem("nv_admin_token", "mock_nv_admin_jwt_token_2026");
    localStorage.setItem("nv_staff_user", JSON.stringify(staffUser));
    setCurrentUser(staffUser);
    setIsAuthenticated(true);

    if (staffUser.role === "doctor") setActiveTab("doctor-queue");
    else if (staffUser.role === "nurse") setActiveTab("nurse-triage");
    else if (staffUser.role === "pharmacy") setActiveTab("pharmacy-stock");
    else setActiveTab("overview");

    fetchDashboardData();
  };

  const handleLogout = () => {
    localStorage.removeItem("nv_admin_token");
    localStorage.removeItem("nv_staff_user");
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  const fetchDashboardData = () => {
    setIsRefreshing(true);
    try {
      setStats(ClientServices.getStats());
      setProducts(ClientServices.getProducts());
      setCategories(ClientServices.getCategories());
      setStaffUsers(ClientServices.getStaffUsers());
      setOrders(ClientServices.getOrders());
      setConsultations(ClientServices.getConsultations());
      setInquiries(ClientServices.getInquiries());
      setFaqs(ClientServices.getFaqs());
      setLocations(ClientServices.getLocations());
      setClinicSettings(ClientServices.getClinicSettings());
      setHeroContent(ClientServices.getHeroPhilosophyContent());
    } catch (e) {
      console.error("Error fetching admin data:", e);
    } finally {
      setIsRefreshing(false);
    }
  };

  const showNotification = (msg: string) => {
    setActionSuccessMsg(msg);
    setTimeout(() => setActionSuccessMsg(""), 4500);
  };

  // CATEGORY & STAFF HANDLERS
  const handleSaveCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory?.name) return;
    try {
      ClientServices.saveCategory(editingCategory);
      setIsDiseaseModalOpen(false);
      setEditingCategory(null);
      fetchDashboardData();
      showNotification("Disease category saved successfully!");
    } catch {
      alert("Failed to save disease");
    }
  };

  const handleDeleteCategory = (id: string) => {
    if (!confirm("Are you sure you want to delete this disease category?")) return;
    try {
      ClientServices.deleteCategory(id);
      fetchDashboardData();
      showNotification("Disease category removed.");
    } catch {
      alert("Failed to delete disease");
    }
  };

  const handleSaveStaffUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingStaffUser?.name || !editingStaffUser?.email) return;
    try {
      ClientServices.saveStaffUser(editingStaffUser);
      setIsUserModalOpen(false);
      setEditingStaffUser(null);
      fetchDashboardData();
      showNotification("Staff member saved successfully!");
    } catch {
      alert("Failed to save staff member");
    }
  };

  const handleDeleteStaffUser = (id: string) => {
    if (!confirm("Are you sure you want to remove this staff account?")) return;
    try {
      ClientServices.deleteStaffUser(id);
      fetchDashboardData();
      showNotification("Staff account removed.");
    } catch {
      alert("Failed to delete staff account");
    }
  };

  const handleOpenPrescription = (patient: ConsultationType) => {
    setSelectedPrescriptionPatient(patient);
    setIsPrescriptionModalOpen(true);
  };

  // DOCTOR ACTIONS
  const handleOpenDiagnosisModal = (patient: ConsultationType) => {
    setDiagnosingPatient(patient);
    setClinicalNotesInput(
      patient.diagnosisNotes ||
        `Clinical presentation for ${patient.condition}. Assessed patient vitals and health history. Formulating natural herbal therapy.`
    );
    setPrescribedRemediesInput(patient.prescribedRemedy || "");
    setDosageInstructionsInput(
      "Take 2 capsules twice daily (morning & evening) 30 minutes before meals with warm water for 60 days."
    );
    setIsDiagnosisModalOpen(true);
  };

  const handleSaveDiagnosis = (e: React.FormEvent) => {
    e.preventDefault();
    if (!diagnosingPatient) return;

    const fullPrescription = `${prescribedRemediesInput.trim()} | Dosage: ${dosageInstructionsInput.trim()}`;

    const updatedData: Partial<ConsultationType> = {
      diagnosisNotes: clinicalNotesInput,
      prescribedRemedy: fullPrescription,
      status: "COMPLETED",
    };

    ClientServices.updateConsultation(diagnosingPatient.id, updatedData);

    const savedPatient: ConsultationType = {
      ...diagnosingPatient,
      ...updatedData,
    };

    setIsDiagnosisModalOpen(false);
    setDiagnosingPatient(null);
    fetchDashboardData();
    showNotification(`Diagnosis completed for ${diagnosingPatient.fullName} & saved for future visits!`);

    handleOpenPrescription(savedPatient);
  };

  // NURSE ACTIONS
  const handleRegisterPatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientForm.fullName || !newPatientForm.phone || !newPatientForm.condition) {
      alert("Please fill out Patient Name, Phone, and Health Condition.");
      return;
    }

    const formattedVitals = `BP: ${newPatientForm.bp} | Pulse: ${newPatientForm.pulse} | Temp: ${newPatientForm.temp} | Weight: ${newPatientForm.weight}`;

    ClientServices.createConsultation({
      fullName: newPatientForm.fullName,
      phone: newPatientForm.phone,
      email: newPatientForm.email,
      age: newPatientForm.age ? parseInt(newPatientForm.age) : undefined,
      gender: newPatientForm.gender,
      condition: newPatientForm.condition,
      preferredDate: newPatientForm.preferredDate,
      preferredTime: newPatientForm.preferredTime,
      vitals: formattedVitals,
      triageNotes: newPatientForm.triageNotes,
      message: newPatientForm.triageNotes,
      status: "PENDING",
    });

    setIsNurseIntakeModalOpen(false);
    setNewPatientForm({
      fullName: "",
      phone: "",
      email: "",
      age: "",
      gender: "Female",
      condition: "",
      bp: "120/80 mmHg",
      pulse: "72 bpm",
      temp: "36.8°C",
      weight: "65 kg",
      triageNotes: "",
      preferredDate: new Date().toISOString().split("T")[0],
      preferredTime: "10:00 AM",
    });
    fetchDashboardData();
    showNotification("Patient registered & booked into Doctor's queue!");
  };

  // PHARMACY ACTIONS
  const handleAdjustStock = (productId: string, delta: number) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;
    const newStock = Math.max(0, (prod.stock || 0) + delta);
    ClientServices.saveProduct({ ...prod, stock: newStock, inStock: newStock > 0 });
    fetchDashboardData();
  };

  const handleSetExactStock = (productId: string, stockVal: number) => {
    const prod = products.find((p) => p.id === productId);
    if (!prod) return;
    const newStock = Math.max(0, stockVal);
    ClientServices.saveProduct({ ...prod, stock: newStock, inStock: newStock > 0 });
    fetchDashboardData();
  };

  const handleDispenseRemedy = (consultationId: string, patientName: string) => {
    ClientServices.updateConsultation(consultationId, { status: "COMPLETED" });
    fetchDashboardData();
    showNotification(`Remedies dispensed successfully for ${patientName}!`);
  };

  // ADMIN OPERATIONS
  const handleSaveClinicSettings = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      ClientServices.saveClinicSettings(clinicSettings);
      setSettingsSuccessMsg("Clinic contact & WhatsApp settings updated successfully!");
      setTimeout(() => setSettingsSuccessMsg(""), 4000);
      fetchDashboardData();
    } catch {
      alert("Failed to save contact settings");
    }
  };

  const handleSaveHeroContent = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const saved = ClientServices.saveHeroPhilosophyContent(heroContent);
      setHeroContent(saved);
      setHeroSuccessMsg("Hero & Healing Philosophy section updated live on the homepage!");
      setTimeout(() => setHeroSuccessMsg(""), 4500);
      showNotification("Homepage first section updated!");
    } catch {
      alert("Failed to save Hero section. If using large uploaded images, try smaller files or paste image URLs.");
    }
  };

  const handleResetHeroContent = () => {
    if (!confirm("Reset the Hero & Healing Philosophy section back to default content and images?")) return;
    const reset = ClientServices.resetHeroPhilosophyContent();
    setHeroContent(reset);
    setHeroSuccessMsg("Restored default Hero & Healing Philosophy content.");
    setTimeout(() => setHeroSuccessMsg(""), 4000);
  };

  const handleHeroSlideImageUpload = async (
    slideIdx: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size should be less than 5MB");
      return;
    }

    setUploadingSlideIndex(slideIdx);
    try {
      const compressedDataUrl = await compressImageToDataUrl(file, 900, 0.82);
      setHeroContent((prev) => ({
        ...prev,
        slides: prev.slides.map((s, idx) =>
          idx === slideIdx ? { ...s, image: compressedDataUrl } : s
        ),
      }));
    } catch {
      alert("Could not process image file. Please try another image.");
    } finally {
      setUploadingSlideIndex(null);
      e.target.value = "";
    }
  };

  const handleAddHeroSlide = () => {
    setHeroContent((prev) => ({
      ...prev,
      slides: [
        ...prev.slides,
        {
          id: `slide-${Date.now()}`,
          image: "/images/bottles.png",
          alt: "Nature Vital Featured Remedy",
          caption: "100% Organic Herbal Formulation",
        },
      ],
    }));
  };

  const handleRemoveHeroSlide = (slideIdx: number) => {
    if (heroContent.slides.length <= 1) {
      alert("At least one slide image is required.");
      return;
    }
    setHeroContent((prev) => ({
      ...prev,
      slides: prev.slides.filter((_, idx) => idx !== slideIdx),
    }));
  };

  const handleAddHeroPillar = () => {
    setHeroContent((prev) => ({
      ...prev,
      pillars: [...prev.pillars, ""],
    }));
  };

  const handleRemoveHeroPillar = (pillarIdx: number) => {
    setHeroContent((prev) => ({
      ...prev,
      pillars: prev.pillars.filter((_, idx) => idx !== pillarIdx),
    }));
  };

  const handleSaveLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLocation?.name || !editingLocation?.town) return;
    try {
      ClientServices.saveLocation(editingLocation);
      setIsLocationModalOpen(false);
      setEditingLocation(null);
      fetchDashboardData();
      showNotification("Clinic branch location updated!");
    } catch {
      alert("Failed to save location");
    }
  };

  const handleDeleteLocation = (id: string) => {
    if (!confirm("Are you sure you want to delete this clinic location?")) return;
    try {
      ClientServices.deleteLocation(id);
      fetchDashboardData();
      showNotification("Location deleted.");
    } catch {
      alert("Failed to delete location");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size should be less than 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result && editingProduct) {
        setEditingProduct({
          ...editingProduct,
          image: result,
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct?.name || !editingProduct?.price) {
      alert("Please fill in required fields (Name and Price)");
      return;
    }

    try {
      ClientServices.saveProduct(editingProduct);
      setIsProductModalOpen(false);
      setEditingProduct(null);
      fetchDashboardData();
      showNotification("Remedy saved successfully.");
    } catch {
      alert("Failed to save remedy.");
    }
  };

  const handleDeleteProduct = (id: string) => {
    if (!confirm("Are you sure you want to delete this remedy formulation?")) return;
    try {
      ClientServices.deleteProduct(id);
      fetchDashboardData();
      showNotification("Remedy deleted.");
    } catch {
      alert("Failed to delete remedy.");
    }
  };

  const handleUpdateOrderStatus = (id: string, status: string) => {
    ClientServices.updateOrderStatus(id, status);
    fetchDashboardData();
    showNotification(`Order status updated to ${status}`);
  };

  const handleUpdateConsultationStatus = (id: string, status: string) => {
    ClientServices.updateConsultationStatus(id, status);
    fetchDashboardData();
    showNotification(`Appointment status updated to ${status}`);
  };

  const handleMarkInquiryRead = (id: string) => {
    ClientServices.markInquiryRead(id);
    fetchDashboardData();
  };

  const handleSaveFaq = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFaq?.question || !editingFaq?.answer) return;
    try {
      ClientServices.saveFaq(editingFaq);
      setIsFaqModalOpen(false);
      setEditingFaq(null);
      fetchDashboardData();
      showNotification("FAQ updated.");
    } catch {
      alert("Failed to save FAQ");
    }
  };

  const handleDeleteFaq = (id: string) => {
    if (!confirm("Are you sure you want to delete this FAQ?")) return;
    try {
      ClientServices.deleteFaq(id);
      fetchDashboardData();
      showNotification("FAQ deleted.");
    } catch {
      alert("Failed to delete FAQ");
    }
  };

  // FILTERED DATA
  const pendingConsultations = useMemo(() => {
    return consultations.filter((c) => c.status === "PENDING" || !c.diagnosisNotes);
  }, [consultations]);

  const completedConsultations = useMemo(() => {
    return consultations.filter((c) => c.status === "COMPLETED" || !!c.diagnosisNotes);
  }, [consultations]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat =
        productCategoryFilter === "all" ||
        p.categoryName?.toLowerCase() === productCategoryFilter.toLowerCase() ||
        p.categorySlug?.toLowerCase() === productCategoryFilter.toLowerCase();
      const matchSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [products, productCategoryFilter, searchQuery]);

  const filteredOrders = useMemo(() => {
    return orders.filter((ord) => {
      const matchStatus = orderStatusFilter === "all" || ord.orderStatus === orderStatusFilter;
      const matchSearch =
        !searchQuery ||
        ord.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ord.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ord.customerPhone.includes(searchQuery);
      return matchStatus && matchSearch;
    });
  }, [orders, orderStatusFilter, searchQuery]);

  const filteredConsultations = useMemo(() => {
    return consultations.filter((c) => {
      const matchStatus =
        consultationStatusFilter === "all" || c.status === consultationStatusFilter;
      const matchSearch =
        !searchQuery ||
        c.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.condition.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.phone.includes(searchQuery);
      return matchStatus && matchSearch;
    });
  }, [consultations, consultationStatusFilter, searchQuery]);

  // LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-[calc(100vh-200px)] bg-[#f4f7f5] font-sans flex flex-col justify-center py-12 px-4 sm:px-6">
        {/* Centered Login Card */}
        <div className="flex-1 flex items-center justify-center">
          <div className="max-w-md w-full bg-white p-8 sm:p-10 rounded-2xl border border-gray-200/90 shadow-sm space-y-6">
            {/* Clinic Logo & Brand Header */}
            <div className="text-center space-y-2">
              <div className="flex justify-center mb-3">
                <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200/70 p-2 flex items-center justify-center shadow-2xs">
                  <Image
                    src="/images/logo.png"
                    alt="Nature Vital Logo"
                    width={44}
                    height={44}
                    className="object-contain"
                  />
                </div>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                Nature Vital Wellness Clinic
              </h2>
              <p className="text-xs text-gray-500 font-medium">
                Healthcare Management System
              </p>
            </div>

            {loginError && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg flex items-center gap-2 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
                <span>{loginError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              {/* Email Address */}
              <div className="text-left">
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Email Address
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your email"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-white text-sm text-gray-900 px-3.5 py-2.5 border border-gray-300 rounded-lg outline-none focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d] transition-all shadow-2xs font-normal"
                />
              </div>

              {/* Password */}
              <div className="text-left">
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="Enter your password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    className="w-full bg-white text-sm text-gray-900 px-3.5 py-2.5 pr-10 border border-gray-300 rounded-lg outline-none focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d] transition-all shadow-2xs font-normal"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-700 cursor-pointer"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Sign In Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#0b3d1d] hover:bg-[#124d26] active:bg-[#082a13] text-white font-semibold py-2.5 px-4 rounded-lg text-sm transition-colors cursor-pointer disabled:opacity-50 shadow-2xs"
                >
                  {loading ? "Signing In..." : "Sign In"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // AUTHENTICATED PORTAL VIEW
  const activeUser = currentUser || DEFAULT_ADMIN;

  return (
    <div className="min-h-screen bg-[#f8faf9] text-gray-900 font-sans flex flex-col">
      {/* Top Navigation Bar (Matches Legacy UI) */}
      <header className="bg-white sticky top-0 z-30 border-b border-gray-200 shadow-2xs print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-full bg-emerald-700/10 border border-emerald-600/30 flex items-center justify-center p-1.5 shrink-0 overflow-hidden shadow-2xs">
              <Image
                src="/images/logo.png"
                alt="Nature Vital Logo"
                width={36}
                height={36}
                className="object-contain"
              />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-gray-900 tracking-tight leading-tight">
                Nature Vital Wellness Clinic
              </h1>
              <p className="text-xs text-gray-500 font-medium">
                Healthcare Management System
              </p>
            </div>
          </div>

          {/* Right User Info, Role Badge & Logout */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* User Icon & Name */}
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-800 hidden sm:inline">
                {activeUser.name || "Dr. Admin User"}
              </span>
              <span className="bg-teal-100 text-teal-800 text-xs px-2.5 py-0.5 rounded-full font-semibold">
                {activeUser.role === "admin" ? "Admin" : activeUser.badgeLabel}
              </span>
            </div>

            {/* Logout button */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors cursor-pointer ml-1 sm:ml-2"
              title="Log out"
            >
              <LogOut className="w-4 h-4 text-gray-500" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Action Notification Banner */}
      {actionSuccessMsg && (
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-4 print:hidden">
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold rounded-2xl flex items-center gap-2.5 shadow-xs animate-in fade-in slide-in-from-top-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>{actionSuccessMsg}</span>
          </div>
        </div>
      )}

      {/* Main Layout Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row gap-6 items-start print:hidden">
        {/* Mobile Administration Menu Bar & Toggle Trigger */}
        {(activeUser.role === "admin" || activeUser.role === "pharmacy") && (
          <div className="lg:hidden w-full bg-white rounded-2xl border border-gray-200 shadow-xs p-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-pulse shrink-0" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Current View
                </span>
                <span className="text-xs font-black text-[#0b3d1d] capitalize">
                  {activeTab.replace("-", " ")}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-2xs ${
                isMobileSidebarOpen
                  ? "bg-rose-50 text-rose-700 border border-rose-200"
                  : "bg-[#0b3d1d] hover:bg-[#124d26] text-white"
              }`}
            >
              {isMobileSidebarOpen ? (
                <>
                  <X className="w-4 h-4" />
                  <span>Close Menu</span>
                </>
              ) : (
                <>
                  <Menu className="w-4 h-4" />
                  <span>{activeUser.role === "admin" ? "Admin Menu" : "Pharmacy Menu"}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        )}

        {/* Navigation Sidebar (For Admin role or Pharmacy role) */}
        {(activeUser.role === "admin" || activeUser.role === "pharmacy") && (
          <aside
            className={`w-full lg:w-64 xl:w-72 shrink-0 bg-white rounded-2xl border border-gray-200/80 shadow-xs p-3 space-y-3 ${
              isMobileSidebarOpen ? "block" : "hidden lg:block"
            }`}
          >
            <div className="px-3 pt-2 pb-1 flex items-center justify-between border-b border-gray-100">
              <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">
                {activeUser.role === "admin" ? "Administration Menu" : "Pharmacy Dispensary Menu"}
              </span>
            </div>

            <nav className="space-y-1">
              {activeUser.role === "pharmacy" ? (
                <>
                  <button
                    onClick={() => {
                      setActiveTab("pharmacy-stock");
                      setSearchQuery("");
                      setIsMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      activeTab === "pharmacy-stock"
                        ? "bg-[#0b3d1d] text-white shadow-xs"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Pill className="w-4 h-4 shrink-0" />
                      <span>Pharmacy & Stock</span>
                    </div>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        activeTab === "pharmacy-stock"
                          ? "bg-amber-400 text-amber-950"
                          : "bg-amber-100 text-amber-900"
                      }`}
                    >
                      {products.length}
                    </span>
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab("diseases");
                      setSearchQuery("");
                      setIsMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      activeTab === "diseases"
                        ? "bg-[#0b3d1d] text-white shadow-xs"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Layers className="w-4 h-4 shrink-0" />
                      <span>Diseases & Conditions</span>
                    </div>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        activeTab === "diseases"
                          ? "bg-emerald-400/90 text-emerald-950"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {categories.length || INITIAL_CATEGORIES.length}
                    </span>
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setActiveTab("overview");
                      setSearchQuery("");
                      setIsMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      activeTab === "overview"
                        ? "bg-[#0b3d1d] text-white shadow-xs"
                        : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <LayoutDashboard className="w-4 h-4 shrink-0" />
                      <span>Overview</span>
                    </div>
                  </button>

              <button
                onClick={() => {
                  setActiveTab("diseases");
                  setSearchQuery("");
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "diseases"
                    ? "bg-[#0b3d1d] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Layers className="w-4 h-4 shrink-0" />
                  <span>Diseases</span>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    activeTab === "diseases"
                      ? "bg-emerald-400/90 text-emerald-950"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {categories.length || INITIAL_CATEGORIES.length}
                </span>
              </button>

              <button
                onClick={() => {
                  setActiveTab("products");
                  setSearchQuery("");
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "products" || activeTab === "medicines"
                    ? "bg-[#0b3d1d] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Package className="w-4 h-4 shrink-0" />
                  <span>Medicines</span>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    activeTab === "products" || activeTab === "medicines"
                      ? "bg-emerald-400 text-emerald-950"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {products.length}
                </span>
              </button>

              <button
                onClick={() => {
                  setActiveTab("patients");
                  setSearchQuery("");
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "patients"
                    ? "bg-[#0b3d1d] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Users className="w-4 h-4 shrink-0" />
                  <span>Today&apos;s Patients</span>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    activeTab === "patients"
                      ? "bg-sky-400 text-sky-950"
                      : "bg-sky-100 text-sky-900"
                  }`}
                >
                  {consultations.length}
                </span>
              </button>

              <button
                onClick={() => {
                  setActiveTab("patient-history");
                  setSearchQuery("");
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "patient-history"
                    ? "bg-[#0b3d1d] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <FileText className="w-4 h-4 shrink-0" />
                  <span>Patient History</span>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveTab("users");
                  setSearchQuery("");
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "users"
                    ? "bg-[#0b3d1d] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <UserCheck className="w-4 h-4 shrink-0" />
                  <span>User Management</span>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    activeTab === "users"
                      ? "bg-purple-400 text-purple-950"
                      : "bg-purple-100 text-purple-900"
                  }`}
                >
                  {staffUsers.length}
                </span>
              </button>

              <div className="pt-2 pb-1 px-3 border-t border-gray-100">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Role Panels
                </span>
              </div>

              <button
                onClick={() => {
                  setActiveTab("doctor-queue");
                  setSearchQuery("");
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "doctor-queue"
                    ? "bg-[#0b3d1d] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Stethoscope className="w-4 h-4 shrink-0" />
                  <span>Doctor Diagnosis</span>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    activeTab === "doctor-queue"
                      ? "bg-amber-400 text-amber-950"
                      : "bg-amber-100 text-amber-900"
                  }`}
                >
                  {pendingConsultations.length}
                </span>
              </button>

              <button
                onClick={() => {
                  setActiveTab("nurse-triage");
                  setSearchQuery("");
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "nurse-triage"
                    ? "bg-[#0b3d1d] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ClipboardList className="w-4 h-4 shrink-0" />
                  <span>Nurse Triage Desk</span>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveTab("pharmacy-stock");
                  setSearchQuery("");
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "pharmacy-stock"
                    ? "bg-[#0b3d1d] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Pill className="w-4 h-4 shrink-0" />
                  <span>Pharmacy & Stock</span>
                </div>
              </button>

              <div className="pt-2 pb-1 px-3 border-t border-gray-100">
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                  Store & Settings
                </span>
              </div>

              <button
                onClick={() => {
                  setActiveTab("orders");
                  setSearchQuery("");
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "orders"
                    ? "bg-[#0b3d1d] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>Orders & M-Pesa</span>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                    activeTab === "orders"
                      ? "bg-emerald-400/90 text-emerald-950"
                      : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {orders.length}
                </span>
              </button>

              <button
                onClick={() => {
                  setActiveTab("inquiries");
                  setSearchQuery("");
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "inquiries"
                    ? "bg-[#0b3d1d] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 shrink-0" />
                  <span>Messages</span>
                </div>
                {inquiries.some((i) => !i.isRead) ? (
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                ) : (
                  <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-gray-100 text-gray-600">
                    {inquiries.length}
                  </span>
                )}
              </button>

              <button
                onClick={() => {
                  setActiveTab("locations");
                  setSearchQuery("");
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "locations"
                    ? "bg-[#0b3d1d] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 shrink-0" />
                  <span>Locations & WhatsApp</span>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveTab("hero-cms");
                  setSearchQuery("");
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "hero-cms"
                    ? "bg-[#0b3d1d] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>Hero & Philosophy</span>
                </div>
              </button>

              <button
                onClick={() => {
                  setActiveTab("faqs");
                  setSearchQuery("");
                  setIsMobileSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === "faqs"
                    ? "bg-[#0b3d1d] text-white shadow-xs"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100/80"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <HelpCircle className="w-4 h-4 shrink-0" />
                  <span>FAQs</span>
                </div>
              </button>
            </>
          )}
        </nav>

            <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-100 space-y-2 mt-4">
              <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-900">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span>Clinic Portal v2.6</span>
              </div>
              <p className="text-[10px] text-gray-500 font-medium">
                Multi-Role Healthcare Management Active.
              </p>
            </div>
          </aside>
        )}

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 w-full min-w-0 space-y-6">
          {/* ========================================================= */}
          {/* ROLE VIEW 1: DOCTOR DASHBOARD (Matches Screenshot 1 UI)    */}
          {/* ========================================================= */}
          {(activeUser.role === "doctor" || activeTab === "doctor-queue") && (
            <div className="space-y-6">
              {/* Doctor Dashboard Title */}
              <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                <div>
                  <h2 className="text-xl font-black text-[#0b3d1d] flex items-center gap-2">
                    <span>📄 Doctor Dashboard</span>
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Review patient triage notes, examine vitals, and issue herbal prescriptions.
                  </p>
                </div>
              </div>

              {/* 4 Metric Cards (Pending Diagnosis, Completed Today, Today's Patients, Total Patients) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* 1. Pending Diagnosis */}
                <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-gray-500">Pending Diagnosis</span>
                    <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-bold text-xs">
                      <Clock className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-amber-600 tracking-tight">
                    {pendingConsultations.length}
                  </div>
                  <div className="text-[11px] text-amber-800 font-semibold mt-1">
                    Awaiting consultation
                  </div>
                </div>

                {/* 2. Completed Today */}
                <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-gray-500">Completed Today</span>
                    <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold text-xs">
                      <CheckCircle2 className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-emerald-700 tracking-tight">
                    {completedConsultations.length}
                  </div>
                  <div className="text-[11px] text-emerald-800 font-semibold mt-1">
                    Diagnosed & prescribed
                  </div>
                </div>

                {/* 3. Today's Patients */}
                <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-gray-500">Today's Patients</span>
                    <div className="w-8 h-8 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center font-bold text-xs">
                      <Users className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-sky-700 tracking-tight">
                    {consultations.length}
                  </div>
                  <div className="text-[11px] text-sky-800 font-semibold mt-1">
                    Registered today
                  </div>
                </div>

                {/* 4. Total Patients */}
                <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-gray-500">Total Patients</span>
                    <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold text-xs">
                      <Activity className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-purple-700 tracking-tight">
                    {consultations.length + inquiries.length + (stats?.totalOrders || orders.length)}
                  </div>
                  <div className="text-[11px] text-purple-800 font-semibold mt-1">
                    Clinic records
                  </div>
                </div>
              </div>

              {/* Queue: Patients Awaiting Diagnosis */}
              <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs p-6 space-y-5">
                <div className="pb-3 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-gray-900 flex items-center gap-2">
                      <span>Queue: Patients Awaiting Diagnosis</span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900">
                        {pendingConsultations.length}
                      </span>
                    </h3>
                    <p className="text-xs text-gray-500">
                      Patients are ordered by registration time. Start with Patient #1.
                    </p>
                  </div>
                </div>

                {/* Queue List or Empty State */}
                {pendingConsultations.length === 0 ? (
                  <div className="text-center py-12 px-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-black text-emerald-950">
                        All patients have been diagnosed!
                      </h4>
                      <p className="text-xs text-emerald-800 max-w-md mx-auto">
                        Great job. All patients have been diagnosed and sent to pharmacy.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {pendingConsultations.map((patient, index) => (
                      <div
                        key={patient.id}
                        className="p-5 sm:p-6 rounded-2xl border border-gray-200/90 bg-white hover:border-emerald-300 transition-all space-y-4 shadow-2xs"
                      >
                        {/* Patient Queue Header */}
                        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gray-100">
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-900 font-black text-xs flex items-center justify-center shrink-0">
                              #{index + 1}
                            </span>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-sm sm:text-base font-black text-gray-900">
                                  {patient.fullName}
                                </h4>
                                {patient.gender && (
                                  <span className="text-[11px] font-semibold text-gray-500">
                                    • {patient.age ? `${patient.age} yrs, ` : ""}
                                    {patient.gender}
                                  </span>
                                )}
                              </div>
                              <span className="text-xs text-gray-500 flex items-center gap-1.5 mt-0.5">
                                <Phone className="w-3 h-3 text-gray-400" />
                                {patient.phone}
                              </span>
                            </div>
                          </div>

                          <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200/60">
                            Awaiting Doctor
                          </span>
                        </div>

                        {/* Health Condition & Chief Complaint */}
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">
                            Condition:
                          </span>
                          <span className="text-xs font-black text-[#0b3d1d] bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200/60">
                            🌿 {patient.condition}
                          </span>
                        </div>

                        {/* Recorded Vitals Strip */}
                        <div className="bg-[#f9faf9] p-3.5 rounded-xl border border-gray-200/80 text-xs">
                          <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 block mb-1.5">
                            Recorded Vitals (Triage Desk):
                          </span>
                          <div className="font-mono font-bold text-gray-800 flex flex-wrap gap-x-4 gap-y-1">
                            <span>{patient.vitals || "BP: 120/80 mmHg • Pulse: 72 bpm • Temp: 36.8°C"}</span>
                          </div>
                          {patient.message && (
                            <p className="text-gray-600 italic mt-2 pt-2 border-t border-gray-200/60">
                              &ldquo;{patient.message}&rdquo;
                            </p>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                          <button
                            onClick={() => handleOpenDiagnosisModal(patient)}
                            className="flex-1 sm:flex-none bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold py-2.5 px-5 rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
                          >
                            <Stethoscope className="w-4 h-4" />
                            <span>Diagnose Patient & Prescribe</span>
                          </button>

                          <a
                            href={`https://wa.me/${patient.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                              `Hello ${patient.fullName}, this is Dr. Simon Kitusawa at Nature Vital Wellness Clinic regarding your consultation for ${patient.condition}.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#25D366] hover:bg-[#20ba59] text-white font-bold py-2.5 px-3.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </a>

                          <a
                            href={`tel:${patient.phone}`}
                            className="bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-2.5 px-3.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>Call</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Completed Diagnoses History */}
              {completedConsultations.length > 0 && (
                <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs p-6 space-y-4">
                  <div className="pb-3 border-b border-gray-100 flex items-center justify-between">
                    <h3 className="text-sm font-black text-gray-900 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>Completed Diagnoses ({completedConsultations.length})</span>
                    </h3>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {completedConsultations.map((c) => (
                      <div key={c.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <strong className="text-sm font-black text-gray-900">{c.fullName}</strong>
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900">
                              Diagnosed
                            </span>
                          </div>
                          <p className="text-xs text-gray-500">
                            🌿 {c.condition} • 📞 {c.phone}
                          </p>
                          {c.prescribedRemedy && (
                            <p className="text-xs font-semibold text-emerald-900 bg-emerald-50 px-2.5 py-1 rounded-lg inline-block mt-1">
                              💊 Prescribed: {c.prescribedRemedy}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => handleOpenPrescription(c)}
                            className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#0b3d1d] border border-emerald-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer active:scale-95 shadow-2xs"
                          >
                            <Printer className="w-3.5 h-3.5 text-emerald-700" />
                            <span>Print Prescription & Record</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* ROLE VIEW 2: NURSE TRIAGE DESK                            */}
          {/* ========================================================= */}
          {(activeUser.role === "nurse" || activeTab === "nurse-triage") && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                <div>
                  <h2 className="text-xl font-black text-sky-950 flex items-center gap-2">
                    <span>👩‍⚕️ Reception & Patient Triage Desk</span>
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Register incoming patients, take vitals, and place them directly into Doctor Simon's queue.
                  </p>
                </div>

                <button
                  onClick={() => setIsNurseIntakeModalOpen(true)}
                  className="bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-2 shadow-xs transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Book Patient for Doctor</span>
                </button>
              </div>

              {/* Triage Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                  <span className="text-xs font-bold text-gray-500">Waiting for Doctor</span>
                  <div className="text-2xl sm:text-3xl font-black text-amber-600 mt-1">
                    {pendingConsultations.length}
                  </div>
                  <div className="text-[11px] text-amber-800 font-semibold mt-1">In triage queue</div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                  <span className="text-xs font-bold text-gray-500">Diagnosed Today</span>
                  <div className="text-2xl sm:text-3xl font-black text-emerald-700 mt-1">
                    {completedConsultations.length}
                  </div>
                  <div className="text-[11px] text-emerald-800 font-semibold mt-1">Completed by Doctor</div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                  <span className="text-xs font-bold text-gray-500">Total Consultations</span>
                  <div className="text-2xl sm:text-3xl font-black text-sky-800 mt-1">
                    {consultations.length}
                  </div>
                  <div className="text-[11px] text-sky-800 font-semibold mt-1">Total registered</div>
                </div>
              </div>

              {/* Patient Intake Table */}
              <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs p-6 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <h3 className="text-sm font-black text-gray-900">
                    Active Patient Intake & Vitals Roster
                  </h3>
                  <button
                    onClick={() => setIsNurseIntakeModalOpen(true)}
                    className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Register New</span>
                  </button>
                </div>

                <div className="divide-y divide-gray-100">
                  {consultations.map((c) => (
                    <div key={c.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <strong className="text-sm font-black text-gray-900">{c.fullName}</strong>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                              c.status === "COMPLETED"
                                ? "bg-emerald-100 text-emerald-900"
                                : "bg-amber-100 text-amber-900"
                            }`}
                          >
                            {c.status}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500">
                          📞 {c.phone} • 🌿 {c.condition}
                        </p>
                        <p className="text-xs font-mono text-gray-700 bg-gray-50 px-2 py-1 rounded-md inline-block">
                          {c.vitals || "BP: 120/80 mmHg | Temp: 36.8°C"}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <a
                          href={`https://wa.me/${c.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(
                            `Hello ${c.fullName}, this is Nature Vital Wellness Clinic reception confirming your consultation appointment.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-bold flex items-center gap-1"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* ROLE VIEW 3: PHARMACY DISPENSARY & INVENTORY              */}
          {/* ========================================================= */}
          {(activeTab === "pharmacy-stock" || (activeUser.role === "pharmacy" && activeTab !== "diseases")) && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                <div>
                  <h2 className="text-xl font-black text-amber-950 flex items-center gap-2">
                    <span>💊 Pharmacy Dispensary & Inventory</span>
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Dispense Doctor prescriptions, manage botanical remedy stock levels, and view low-inventory alerts.
                  </p>
                </div>

                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search remedy..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-56 text-xs text-gray-900 bg-gray-50 pl-3 pr-8 py-2 border border-gray-300 rounded-xl outline-none focus:border-amber-600 focus:bg-white"
                  />
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-2.5" />
                </div>
              </div>

              {/* Pharmacy Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                  <span className="text-xs font-bold text-gray-500">Total Remedies</span>
                  <div className="text-2xl sm:text-3xl font-black text-[#0b3d1d] mt-1">
                    {products.length}
                  </div>
                  <div className="text-[11px] text-emerald-800 font-semibold mt-1">Formulations</div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                  <span className="text-xs font-bold text-gray-500">Low Stock (&lt; 15)</span>
                  <div className="text-2xl sm:text-3xl font-black text-rose-600 mt-1">
                    {products.filter((p) => (p.stock || 0) < 15).length}
                  </div>
                  <div className="text-[11px] text-rose-700 font-semibold mt-1">Needs reordering</div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                  <span className="text-xs font-bold text-gray-500">Prescriptions Ready</span>
                  <div className="text-2xl sm:text-3xl font-black text-amber-600 mt-1">
                    {completedConsultations.filter((c) => c.prescribedRemedy).length}
                  </div>
                  <div className="text-[11px] text-amber-800 font-semibold mt-1">From Dr. Simon</div>
                </div>
                <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                  <span className="text-xs font-bold text-gray-500">Customer Orders</span>
                  <div className="text-2xl sm:text-3xl font-black text-sky-700 mt-1">
                    {orders.length}
                  </div>
                  <div className="text-[11px] text-sky-800 font-semibold mt-1">Dispensed & Dispatched</div>
                </div>
              </div>

              {/* Prescriptions to Dispense */}
              <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs p-6 space-y-4">
                <div className="pb-3 border-b border-gray-100 flex items-center justify-between">
                  <h3 className="text-sm font-black text-gray-900 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-emerald-700" />
                    <span>Doctor Prescriptions Awaiting Remedy Dispensation</span>
                  </h3>
                </div>

                <div className="divide-y divide-gray-100">
                  {completedConsultations.filter((c) => c.prescribedRemedy).length === 0 ? (
                    <div className="text-center py-6 text-xs text-gray-400">
                      No prescriptions pending fulfillment.
                    </div>
                  ) : (
                    completedConsultations
                      .filter((c) => c.prescribedRemedy)
                      .map((c) => (
                        <div key={c.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="space-y-1">
                            <strong className="text-sm font-black text-gray-900">{c.fullName}</strong>
                            <p className="text-xs text-gray-500">
                              🌿 Diagnosis: {c.condition} • 📞 {c.phone}
                            </p>
                            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200/70 text-xs font-bold text-amber-950 mt-1">
                              💊 Prescribed: {c.prescribedRemedy}
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              onClick={() => handleDispenseRemedy(c.id, c.fullName)}
                              className="bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold py-2 px-4 rounded-xl text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Dispense & Fulfill</span>
                            </button>
                          </div>
                        </div>
                      ))
                  )}
                </div>
              </div>

              {/* Remedies Inventory Stock Table */}
              <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between pb-3 border-b border-gray-100 gap-3">
                  <div>
                    <h3 className="text-sm font-black text-gray-900">Remedies Stock Inventory</h3>
                    <span className="text-xs text-gray-500">{filteredProducts.length} botanical formulations</span>
                  </div>

                  <button
                    onClick={() => {
                      const defaultCat = categories[0] || INITIAL_CATEGORIES[0];
                      setEditingProduct({
                        name: "",
                        description: "",
                        price: 3500,
                        categoryName: defaultCat?.name || "General Health",
                        categorySlug: defaultCat?.slug || "general-health",
                        image: "",
                        stock: 50,
                        inStock: true,
                        isFeatured: false,
                        isBestSeller: false,
                        benefits: [],
                        usageGuide: "",
                      });
                      setIsProductModalOpen(true);
                    }}
                    className="bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold py-2 px-3.5 rounded-xl text-xs flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-95"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add New Medicine</span>
                  </button>
                </div>

                {/* Mobile Responsive Stock Cards (Aligned with Admin Medicine Section Structure) */}
                <div className="space-y-3 sm:hidden">
                  {filteredProducts.map((prod) => (
                    <div
                      key={prod.id}
                      className="p-4 rounded-2xl bg-white border border-gray-200 shadow-2xs space-y-3"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-xl bg-emerald-50/70 border border-gray-200/80 overflow-hidden shrink-0 flex items-center justify-center">
                          {prod.image ? (
                            <Image
                              src={prod.image}
                              alt={prod.name}
                              width={48}
                              height={48}
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <Pill className="w-5 h-5 text-emerald-800" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <strong className="text-xs font-black text-gray-900 block leading-snug">
                            {prod.name}
                          </strong>
                          <div className="flex items-center gap-1.5 flex-wrap mt-1">
                            <span className="text-[10px] text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded inline-block">
                              {prod.categoryName || prod.categorySlug}
                            </span>
                            {prod.isBestSeller && (
                              <span className="bg-amber-100 text-amber-900 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded border border-amber-200">
                                Best Seller
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2.5 border-t border-gray-100 text-xs">
                        <span
                          className={`px-2.5 py-1 rounded-full font-bold text-[10px] shrink-0 ${
                            (prod.stock || 0) < 15
                              ? "bg-rose-100 text-rose-800"
                              : "bg-emerald-100 text-emerald-800"
                          }`}
                        >
                          {prod.stock || 0} units
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleAdjustStock(prod.id, -1)}
                            className="w-8 h-8 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold flex items-center justify-center cursor-pointer active:scale-95"
                            title="Decrease stock"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleAdjustStock(prod.id, 1)}
                            className="w-8 h-8 rounded-xl bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold flex items-center justify-center cursor-pointer active:scale-95"
                            title="Increase stock"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              const val = prompt(`Enter exact stock count for ${prod.name}:`, String(prod.stock || 0));
                              if (val !== null && !isNaN(parseInt(val))) {
                                handleSetExactStock(prod.id, parseInt(val));
                              }
                            }}
                            className="px-3 py-1.5 rounded-xl bg-gray-50 hover:bg-gray-100 text-[11px] font-bold text-gray-700 border border-gray-200 cursor-pointer active:scale-95"
                          >
                            Set #
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop Spacious Table */}
                <div className="hidden sm:block overflow-x-auto">
                  <table className="w-full text-left text-xs min-w-[560px]">
                    <thead>
                      <tr className="border-b border-gray-100 text-[10px] font-black uppercase text-gray-400">
                        <th className="py-3 px-3">Remedy Name</th>
                        <th className="py-3 px-3">Category</th>
                        <th className="py-3 px-3">Stock Level</th>
                        <th className="py-3 px-3 text-right">Quick Adjust Stock</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {filteredProducts.map((prod) => (
                        <tr key={prod.id} className="hover:bg-gray-50/80 transition-colors">
                          <td className="py-3.5 px-3">
                            <div className="font-black text-gray-900 text-sm">{prod.name}</div>
                            <div className="text-[11px] text-gray-400">{prod.subtitle || "Standard botanical pack"}</div>
                          </td>
                          <td className="py-3.5 px-3 text-gray-600 font-medium">{prod.categoryName || prod.categorySlug}</td>
                          <td className="py-3.5 px-3">
                            <span
                              className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                                (prod.stock || 0) < 15
                                  ? "bg-rose-100 text-rose-800"
                                  : "bg-emerald-100 text-emerald-800"
                              }`}
                            >
                              {prod.stock || 0} units
                            </span>
                          </td>
                          <td className="py-3.5 px-3 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <button
                                onClick={() => handleAdjustStock(prod.id, -1)}
                                className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold flex items-center justify-center cursor-pointer"
                                title="Decrease stock"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleAdjustStock(prod.id, 1)}
                                className="w-7 h-7 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold flex items-center justify-center cursor-pointer"
                                title="Increase stock"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => {
                                  const val = prompt(`Enter exact stock count for ${prod.name}:`, String(prod.stock || 0));
                                  if (val !== null && !isNaN(parseInt(val))) {
                                    handleSetExactStock(prod.id, parseInt(val));
                                  }
                                }}
                                className="px-2.5 py-1 rounded-lg bg-gray-50 hover:bg-gray-100 text-[10px] font-bold text-gray-700 border border-gray-200 cursor-pointer"
                              >
                                Set #
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* ROLE VIEW 4: OFFICE ADMIN MASTER DASHBOARD                */}
          {/* ========================================================= */}
          {activeUser.role === "admin" && activeTab === "overview" && (
            <div className="space-y-6">
              {/* Header Title & Print Daily Report Button */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs">
                <div>
                  <h2 className="text-xl font-black text-gray-900 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-[#0b3d1d]" />
                    <span>Administration Dashboard</span>
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Nature Vital Wellness Clinic • Healthcare Management System
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    onClick={() => setIsReportModalOpen(true)}
                    className="bg-[#0b3d1d] hover:bg-[#124d26] active:bg-[#082a13] text-white font-black px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-xs transition-all cursor-pointer hover:shadow-md hover:scale-[1.02]"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print Daily Report</span>
                  </button>
                </div>
              </div>

              {/* Metric KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      Today's Patients
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-sky-50 text-sky-800 flex items-center justify-center font-bold text-xs">
                      <Users className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-[#0b3d1d] tracking-tight">
                    {consultations.length}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-sky-700 font-bold mt-2">
                    <Activity className="w-3.5 h-3.5" />
                    <span>Active clinical queue</span>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      Total Patients
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center font-bold text-xs">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                    {consultations.length + inquiries.length + (stats?.totalOrders || orders.length)}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-amber-700 font-bold mt-2">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Registered records</span>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      Diseases
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-800 flex items-center justify-center font-bold text-xs">
                      <Layers className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                    {INITIAL_CATEGORIES.length}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-purple-700 font-bold mt-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Health conditions</span>
                  </div>
                </div>

                <div className="bg-white p-5 rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-md transition-all">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                      Medicines
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold text-xs">
                      <Pill className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-[#0b3d1d] tracking-tight">
                    {products.length}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 font-bold mt-2">
                    <Package className="w-3.5 h-3.5" />
                    <span>Pharmacy formulations</span>
                  </div>
                </div>
              </div>

              {/* Grid: Orders & Appointments */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-emerald-700" />
                      <h3 className="text-sm font-black text-gray-900">Recent Customer Orders</h3>
                    </div>
                    <button
                      onClick={() => setActiveTab("orders")}
                      className="text-xs font-bold text-emerald-800 hover:text-emerald-900 flex items-center gap-1"
                    >
                      <span>View All</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {orders.slice(0, 4).map((ord) => (
                      <div key={ord.id} className="py-3 flex items-center justify-between gap-4">
                        <div>
                          <strong className="text-xs font-black text-gray-900 block">{ord.customerName}</strong>
                          <span className="text-[11px] text-gray-500">
                            #{ord.orderNumber} • {ord.customerPhone}
                          </span>
                        </div>
                        <div className="text-right">
                          <div className="text-xs font-black text-[#0b3d1d]">
                            {ord.items?.length || 1} Remedy Package
                          </div>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                            {ord.orderStatus}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-xs space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-emerald-700" />
                      <h3 className="text-sm font-black text-gray-900">Doctor Patient Queue</h3>
                    </div>
                    <button
                      onClick={() => setActiveTab("doctor-queue")}
                      className="text-xs font-bold text-emerald-800 hover:text-emerald-900 flex items-center gap-1"
                    >
                      <span>Open Doctor View</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-gray-100">
                    {consultations.slice(0, 4).map((c) => (
                      <div key={c.id} className="py-3 flex items-center justify-between gap-4">
                        <div>
                          <strong className="text-xs font-black text-gray-900 block">{c.fullName}</strong>
                          <span className="text-[11px] text-gray-500">🌿 {c.condition}</span>
                        </div>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            c.status === "COMPLETED"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-amber-100 text-amber-900"
                          }`}
                        >
                          {c.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: DISEASES */}
          {(activeUser.role === "admin" || activeUser.role === "pharmacy") && activeTab === "diseases" && (
            <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs p-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-100">
                <div>
                  <h3 className="text-lg font-black text-[#0b3d1d]">Diseases & Health Conditions</h3>
                  <p className="text-xs text-gray-500">
                    Natural botanical treatment categories and condition catalogs
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingCategory({
                      name: "",
                      description: "",
                      image: "/images/categories/general-wellness.jpg",
                    });
                    setIsDiseaseModalOpen(true);
                  }}
                  className="bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Disease</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {(categories.length > 0 ? categories : INITIAL_CATEGORIES).map((cat) => (
                  <div
                    key={cat.id}
                    className="p-5 rounded-2xl border border-gray-200 bg-white hover:border-emerald-300 transition-all space-y-3 flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-black text-gray-900">{cat.name}</h4>
                        <span className="text-[10px] font-bold bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md">
                          {products.filter((p) => p.categorySlug === cat.slug).length} Remedies
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-3">{cat.description}</p>
                    </div>
                    <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-gray-100">
                      <button
                        onClick={() => {
                          setEditingCategory(cat);
                          setIsDiseaseModalOpen(true);
                        }}
                        className="p-1.5 text-gray-600 hover:text-emerald-700 rounded-lg hover:bg-gray-100"
                        title="Edit disease"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(cat.id)}
                        className="p-1.5 text-gray-600 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                        title="Delete disease"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: TODAY'S PATIENTS */}
          {activeUser.role === "admin" && activeTab === "patients" && (
            <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
                <div>
                  <h3 className="text-lg font-black text-[#0b3d1d]">Today&apos;s Registered Patients</h3>
                  <p className="text-xs text-gray-500">
                    Live patient queue and triage vitals for today ({new Date().toLocaleDateString("en-GB", { weekday: "long", year: "numeric", month: "long", day: "numeric" })})
                  </p>
                </div>
                <button
                  onClick={() => setIsNurseIntakeModalOpen(true)}
                  className="bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Register Patient</span>
                </button>
              </div>

              <div className="divide-y divide-gray-100">
                {consultations.map((c, index) => (
                  <div key={c.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-gray-50/60 p-3 rounded-2xl transition-colors">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-emerald-100 text-[#0b3d1d] text-xs font-black flex items-center justify-center">
                          #{index + 1}
                        </span>
                        <strong className="text-sm font-black text-gray-900">{c.fullName}</strong>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            c.status === "COMPLETED"
                              ? "bg-emerald-100 text-emerald-900"
                              : "bg-amber-100 text-amber-900"
                          }`}
                        >
                          {c.status}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500">
                        📞 {c.phone} • {c.age ? `${c.age} yrs` : "Age N/A"} • {c.gender || "Female"} • 🌿 <strong>{c.condition}</strong>
                      </p>
                      <p className="text-xs font-mono text-gray-700 bg-gray-50 px-2.5 py-1 rounded-lg inline-block border border-gray-100">
                        {c.vitals || "BP: 120/80 mmHg | Temp: 36.8°C | Pulse: 72 bpm | Weight: 65 kg"}
                      </p>
                      {c.prescribedRemedy && (
                        <p className="text-xs font-semibold text-emerald-900 bg-emerald-50 px-2.5 py-1 rounded-lg block border border-emerald-100">
                          💊 Prescribed: {c.prescribedRemedy}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {c.status === "COMPLETED" ? (
                        <button
                          onClick={() => handleOpenPrescription(c)}
                          className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#0b3d1d] border border-emerald-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-2xs"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>Print Prescription</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleOpenDiagnosisModal(c)}
                          className="px-3.5 py-1.5 rounded-xl bg-[#0b3d1d] hover:bg-[#124d26] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-2xs"
                        >
                          <Stethoscope className="w-3.5 h-3.5" />
                          <span>Diagnose</span>
                        </button>
                      )}
                      <a
                        href={`https://wa.me/${c.phone.replace(/[^0-9]/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200"
                        title="WhatsApp"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: PATIENT HISTORY */}
          {activeUser.role === "admin" && activeTab === "patient-history" && (
            <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
                <div>
                  <h3 className="text-lg font-black text-[#0b3d1d]">Patient Clinical History & Archive</h3>
                  <p className="text-xs text-gray-500">
                    Complete historical record of patient diagnoses, triage vitals, and prescribed herbal therapies.
                  </p>
                </div>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search patient, phone, condition..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-64 text-xs bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 pr-8 outline-none focus:border-emerald-600 focus:bg-white"
                  />
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-2.5" />
                </div>
              </div>

              <div className="space-y-4">
                {filteredConsultations.map((c) => (
                  <div
                    key={c.id}
                    className="p-5 rounded-2xl border border-gray-200 bg-white hover:border-emerald-300 transition-all space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                      <div>
                        <strong className="text-sm font-black text-gray-900">{c.fullName}</strong>
                        <span className="text-xs text-gray-500 ml-2">
                          📞 {c.phone} • {c.gender || "Female"} • {c.age ? `${c.age} yrs` : ""} • 🗓️ {new Date(c.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                            c.status === "COMPLETED"
                              ? "bg-emerald-100 text-emerald-900"
                              : "bg-amber-100 text-amber-900"
                          }`}
                        >
                          {c.status}
                        </span>
                        {c.status === "COMPLETED" && (
                          <button
                            onClick={() => handleOpenPrescription(c)}
                            className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-[#0b3d1d] text-[11px] font-bold flex items-center gap-1 border border-emerald-200 cursor-pointer"
                          >
                            <Printer className="w-3 h-3" />
                            <span>Prescription</span>
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      <div className="p-3 bg-gray-50 rounded-xl space-y-1">
                        <span className="text-[10px] font-bold uppercase text-gray-400 block">Condition</span>
                        <strong className="text-gray-900">{c.condition}</strong>
                        <div className="text-gray-500 text-[11px]">{c.vitals || "BP: 120/80 mmHg"}</div>
                      </div>

                      <div className="p-3 bg-gray-50 rounded-xl space-y-1 md:col-span-2">
                        <span className="text-[10px] font-bold uppercase text-gray-400 block">Doctor Assessment & Prescriptions</span>
                        <p className="text-gray-700 font-medium">{c.diagnosisNotes || "Naturopathic consultation conducted."}</p>
                        {c.prescribedRemedy && (
                          <div className="text-emerald-900 font-bold bg-emerald-50 px-2 py-1 rounded-md text-[11px] mt-1 border border-emerald-100">
                            🌿 Remedy: {c.prescribedRemedy}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: USER MANAGEMENT */}
          {activeUser.role === "admin" && activeTab === "users" && (
            <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
                <div>
                  <h3 className="text-lg font-black text-[#0b3d1d]">Staff User Management</h3>
                  <p className="text-xs text-gray-500">
                    Manage medical directors, doctors, triage nurses, pharmacists, and administrative accounts.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setEditingStaffUser({
                      name: "",
                      email: "",
                      username: "",
                      role: "doctor",
                      title: "Consulting Naturopath",
                    });
                    setIsUserModalOpen(true);
                  }}
                  className="bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Staff User</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {staffUsers.map((user) => (
                  <div
                    key={user.id}
                    className="p-5 rounded-2xl border border-gray-200 bg-white hover:border-emerald-300 transition-all flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-2xl bg-[#0b3d1d] text-white font-black flex items-center justify-center text-sm shadow-2xs shrink-0">
                        {user.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()}
                      </div>
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <strong className="text-sm font-black text-gray-900">{user.name}</strong>
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${
                              user.role === "doctor"
                                ? "bg-emerald-100 text-emerald-900"
                                : user.role === "nurse"
                                ? "bg-sky-100 text-sky-900"
                                : user.role === "pharmacy"
                                ? "bg-amber-100 text-amber-900"
                                : "bg-purple-100 text-purple-900"
                            }`}
                          >
                            {user.role}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500">{user.title || "Clinic Staff"}</p>
                        <p className="text-[11px] font-mono text-gray-400">
                          {user.email} • Username: <strong>{user.username}</strong>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => {
                          setEditingStaffUser(user);
                          setIsUserModalOpen(true);
                        }}
                        className="p-1.5 text-gray-600 hover:text-emerald-700 rounded-lg hover:bg-gray-100"
                        title="Edit user"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      {user.username !== "admin" && (
                        <button
                          onClick={() => handleDeleteStaffUser(user.id)}
                          className="p-1.5 text-gray-600 hover:text-rose-600 rounded-lg hover:bg-rose-50"
                          title="Delete user"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: MEDICINES FORMULARY (Classic List / Table Layout) */}
          {activeUser.role === "admin" && (activeTab === "products" || activeTab === "medicines") && (
            <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-gray-100">
                <div>
                  <h3 className="text-lg font-black text-[#0b3d1d]">Medicines & Remedies Formulary</h3>
                  <p className="text-xs text-gray-500">
                    Botanical formulations, pricing, and active pharmacy stock inventory
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search remedies..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-48 sm:w-60 text-xs bg-gray-50 border border-gray-300 rounded-xl px-3 py-2 pr-8 outline-none focus:border-emerald-600 focus:bg-white transition-all"
                    />
                    <Search className="w-3.5 h-3.5 text-gray-400 absolute right-2.5 top-2.5" />
                  </div>

                  <button
                    onClick={() => {
                      const defaultCat = INITIAL_CATEGORIES[0];
                      setEditingProduct({
                        name: "",
                        description: "",
                        price: 3500,
                        categoryName: defaultCat?.name || "General Health",
                        categorySlug: defaultCat?.slug || "general-health",
                        image: "",
                        stock: 0,
                        inStock: true,
                        isFeatured: false,
                        isBestSeller: false,
                        benefits: [],
                        usageGuide: "",
                      });
                      setIsProductModalOpen(true);
                    }}
                    className="bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Remedy</span>
                  </button>
                </div>
              </div>

              {/* Formulary List Responsive Mobile Cards */}
              <div className="space-y-3 sm:hidden">
                {filteredProducts.length === 0 ? (
                  <div className="py-8 text-center text-gray-400 text-xs">
                    No remedies found matching your search.
                  </div>
                ) : (
                  filteredProducts.map((p) => (
                    <div
                      key={p.id}
                      className="p-4 rounded-2xl bg-white border border-gray-200 shadow-2xs space-y-3"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-xl bg-emerald-50/70 border border-gray-200/80 overflow-hidden shrink-0 flex items-center justify-center">
                          {p.image ? (
                            <Image
                              src={p.image}
                              alt={p.name}
                              width={48}
                              height={48}
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <Pill className="w-5 h-5 text-emerald-800" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <strong className="text-xs font-black text-gray-900 leading-snug">
                              {p.name}
                            </strong>
                            {p.isBestSeller && (
                              <span className="bg-amber-100 text-amber-900 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded border border-amber-200">
                                Best Seller
                              </span>
                            )}
                            {p.isFeatured && (
                              <span className="bg-emerald-100 text-emerald-900 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded border border-emerald-200">
                                Featured
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-emerald-800 font-bold bg-emerald-50 px-2 py-0.5 rounded inline-block mt-1">
                            {p.categoryName || p.categorySlug}
                          </span>
                        </div>
                      </div>

                      {p.description && (
                        <p className="text-[11px] text-gray-500 line-clamp-2">
                          {p.description}
                        </p>
                      )}

                      <div className="flex items-center justify-between pt-2.5 border-t border-gray-100 text-xs">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                              (p.stock || 0) < 15
                                ? "bg-rose-100 text-rose-800"
                                : "bg-emerald-100 text-emerald-800"
                            }`}
                          >
                            {p.stock || 0} units
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleAdjustStock(p.id, -1)}
                            className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold flex items-center justify-center cursor-pointer active:scale-95"
                            title="Decrease stock"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleAdjustStock(p.id, 1)}
                            className="w-7 h-7 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold flex items-center justify-center cursor-pointer active:scale-95"
                            title="Increase stock"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              setEditingProduct(p);
                              setIsProductModalOpen(true);
                            }}
                            className="p-1.5 text-gray-600 hover:text-emerald-700 rounded-lg hover:bg-gray-100 cursor-pointer ml-1 active:scale-95"
                            title="Edit remedy"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            className="p-1.5 text-gray-600 hover:text-rose-600 rounded-lg hover:bg-rose-50 cursor-pointer active:scale-95"
                            title="Delete remedy"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Desktop Spacious Formulary List Table */}
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-left text-xs min-w-[560px]">
                  <thead>
                    <tr className="border-b border-gray-200 text-[11px] font-black uppercase text-gray-400 tracking-wider">
                      <th className="py-3.5 px-3">Remedy & Formulation</th>
                      <th className="py-3.5 px-3">Category</th>
                      <th className="py-3.5 px-3">Stock Level</th>
                      <th className="py-3.5 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredProducts.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="py-8 text-center text-gray-400 text-xs">
                          No remedies found matching your search.
                        </td>
                      </tr>
                    ) : (
                      filteredProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-gray-50/80 transition-colors">
                          <td className="py-3.5 px-3">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-xl bg-emerald-50/70 border border-gray-200/80 overflow-hidden shrink-0 flex items-center justify-center">
                                {p.image ? (
                                  <Image
                                    src={p.image}
                                    alt={p.name}
                                    width={48}
                                    height={48}
                                    className="w-full h-full object-contain"
                                  />
                                ) : (
                                  <Pill className="w-5 h-5 text-emerald-800" />
                                )}
                              </div>
                              <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="font-black text-gray-900 text-sm">{p.name}</span>
                                  {p.isBestSeller && (
                                    <span className="bg-amber-100 text-amber-900 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded border border-amber-200">
                                      Best Seller
                                    </span>
                                  )}
                                  {p.isFeatured && (
                                    <span className="bg-emerald-100 text-emerald-900 text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded border border-emerald-200">
                                      Featured
                                    </span>
                                  )}
                                </div>
                                <div className="text-[11px] text-gray-500 line-clamp-1 max-w-md mt-0.5">
                                  {p.description || p.subtitle || "Standard botanical herbal therapy"}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-3">
                            <span className="inline-block text-[10px] font-bold uppercase bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-md border border-emerald-100">
                              {p.categoryName || p.categorySlug}
                            </span>
                          </td>
                          <td className="py-3.5 px-3 whitespace-nowrap">
                            <span
                              className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                                (p.stock || 0) < 15
                                  ? "bg-rose-100 text-rose-800"
                                  : "bg-emerald-100 text-emerald-800"
                              }`}
                            >
                              {p.stock || 0} units
                            </span>
                          </td>
                          <td className="py-3.5 px-3 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              <button
                                onClick={() => handleAdjustStock(p.id, -1)}
                                className="w-7 h-7 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold flex items-center justify-center cursor-pointer"
                                title="Decrease stock"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleAdjustStock(p.id, 1)}
                                className="w-7 h-7 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-bold flex items-center justify-center cursor-pointer"
                                title="Increase stock"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => {
                                  setEditingProduct(p);
                                  setIsProductModalOpen(true);
                                }}
                                className="p-1.5 text-gray-600 hover:text-emerald-700 rounded-lg hover:bg-gray-100 cursor-pointer ml-1"
                                title="Edit remedy"
                              >
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(p.id)}
                                className="p-1.5 text-gray-600 hover:text-rose-600 rounded-lg hover:bg-rose-50 cursor-pointer"
                                title="Delete remedy"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB: ORDERS & M-PESA */}
          {activeUser.role === "admin" && activeTab === "orders" && (
            <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs p-6 space-y-6">
              <div>
                <h3 className="text-lg font-black text-[#0b3d1d]">Customer Orders & M-Pesa Dispatches</h3>
                <p className="text-xs text-gray-500">Manage orders, track fulfillment and delivery</p>
              </div>

              <div className="space-y-4">
                {filteredOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="p-5 rounded-2xl border border-gray-200 bg-white hover:border-emerald-300 transition-all space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gray-100">
                      <div>
                        <strong className="text-sm font-black text-gray-900">{ord.customerName}</strong>
                        <span className="text-xs text-gray-500 ml-2">#{ord.orderNumber} • 📞 {ord.customerPhone}</span>
                      </div>
                      <select
                        value={ord.orderStatus}
                        onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value)}
                        className="text-xs font-bold px-2.5 py-1 rounded-lg border border-gray-200 bg-gray-50"
                      >
                        <option value="PENDING">PENDING</option>
                        <option value="PROCESSING">PROCESSING</option>
                        <option value="SHIPPED">SHIPPED</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                    </div>

                    <div className="text-xs text-gray-600">
                      <strong>Delivery:</strong> {ord.deliveryAddress}, {ord.city}
                    </div>

                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 text-xs">
                      <span className="font-bold text-[#0b3d1d] flex items-center gap-1.5">
                        <Package className="w-3.5 h-3.5 text-emerald-700" />
                        <span>{ord.items?.length || 1} Remedy Item(s) Selected</span>
                      </span>
                      <span className="font-mono text-emerald-800 font-semibold">{ord.paymentMethod} {ord.mpesaReceipt && `• ${ord.mpesaReceipt}`}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: MESSAGES & INQUIRIES */}
          {activeUser.role === "admin" && activeTab === "inquiries" && (
            <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs p-6 space-y-6">
              <div>
                <h3 className="text-lg font-black text-[#0b3d1d]">Messages & Inquiries</h3>
                <p className="text-xs text-gray-500">Submissions from contact pages</p>
              </div>

              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="p-4 rounded-2xl border border-gray-200 bg-white space-y-2">
                    <div className="flex items-center justify-between pb-2 border-b border-gray-100">
                      <div>
                        <strong className="text-sm font-black text-gray-900">{inq.name}</strong>
                        <span className="text-xs text-gray-500 ml-2">✉️ {inq.email} • 📞 {inq.phone}</span>
                      </div>
                      {!inq.isRead && (
                        <button
                          onClick={() => handleMarkInquiryRead(inq.id)}
                          className="text-xs bg-emerald-100 text-emerald-900 font-bold px-2.5 py-0.5 rounded-md"
                        >
                          Mark Read
                        </button>
                      )}
                    </div>
                    <div className="text-xs font-bold text-[#0b3d1d]">Subject: {inq.subject}</div>
                    <p className="text-xs text-gray-600 bg-gray-50 p-2.5 rounded-xl">{inq.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: LOCATIONS & WHATSAPP */}
          {activeUser.role === "admin" && activeTab === "locations" && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-black text-[#0b3d1d]">Clinic Locations & WhatsApp Management</h3>
                  <p className="text-xs text-gray-500">Configure clinic branch lines, working hours, and maps</p>
                </div>
                <button
                  onClick={() => {
                    setEditingLocation({
                      town: "",
                      name: "",
                      building: "",
                      address: "",
                      phone: "+254 757 590 590 / +254 721 488 888",
                      whatsapp: "254757590590",
                      email: "info@naturevitalcenter.com",
                      workingHours: "Mon - Sat: 8:00 AM – 6:00 PM",
                      mapEmbedUrl: "",
                      mapDirectionsUrl: "",
                      isHeadquarters: false,
                    });
                    setIsLocationModalOpen(true);
                  }}
                  className="bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Branch</span>
                </button>
              </div>

              {settingsSuccessMsg && (
                <div className="p-3.5 bg-emerald-50 text-emerald-900 text-xs font-bold rounded-xl flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{settingsSuccessMsg}</span>
                </div>
              )}

              <form onSubmit={handleSaveClinicSettings} className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-xs space-y-5">
                <div>
                  <h4 className="text-sm font-black text-gray-900">
                    Global WhatsApp Hotline Lines & Direct Consultation Routing
                  </h4>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Configure the 2 official WhatsApp numbers and routing channels (one for booking appointments, one for general inquiries).
                  </p>
                </div>

                {/* Line 1: Appointments */}
                <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-100 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                    <strong className="text-xs font-black text-[#0b3d1d] uppercase">
                      Channel 1: Book Appointments Desk
                    </strong>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">WhatsApp Number (Digits only)</label>
                      <input
                        type="text"
                        placeholder="254757590590"
                        value={clinicSettings.whatsappAppointments}
                        onChange={(e) =>
                          setClinicSettings({
                            ...clinicSettings,
                            whatsappAppointments: e.target.value,
                            whatsappNumber: e.target.value,
                          })
                        }
                        className="w-full text-xs font-mono font-bold px-3 py-2 bg-white border border-gray-300 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Display Label</label>
                      <input
                        type="text"
                        placeholder="Book Appointment Desk (+254 757 590 590)"
                        value={clinicSettings.whatsappAppointmentsLabel || ""}
                        onChange={(e) =>
                          setClinicSettings({
                            ...clinicSettings,
                            whatsappAppointmentsLabel: e.target.value,
                          })
                        }
                        className="w-full text-xs font-semibold px-3 py-2 bg-white border border-gray-300 rounded-xl"
                      />
                    </div>
                  </div>
                </div>

                {/* Line 2: Enquiries */}
                <div className="p-4 rounded-2xl bg-sky-50/50 border border-sky-100 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-600" />
                    <strong className="text-xs font-black text-sky-950 uppercase">
                      Channel 2: General Health & Remedy Enquiries
                    </strong>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">WhatsApp Number (Digits only)</label>
                      <input
                        type="text"
                        placeholder="254721488888"
                        value={clinicSettings.whatsappEnquiries}
                        onChange={(e) =>
                          setClinicSettings({
                            ...clinicSettings,
                            whatsappEnquiries: e.target.value,
                          })
                        }
                        className="w-full text-xs font-mono font-bold px-3 py-2 bg-white border border-gray-300 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">Display Label</label>
                      <input
                        type="text"
                        placeholder="General Inquiries (+254 721 488 888)"
                        value={clinicSettings.whatsappEnquiriesLabel || ""}
                        onChange={(e) =>
                          setClinicSettings({
                            ...clinicSettings,
                            whatsappEnquiriesLabel: e.target.value,
                          })
                        }
                        className="w-full text-xs font-semibold px-3 py-2 bg-white border border-gray-300 rounded-xl"
                      />
                    </div>
                  </div>
                </div>

                {/* Registration Number & Phone Call Hotlines */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Clinic Reg. Number (Who We Are / FAQs)</label>
                    <input
                      type="text"
                      placeholder="PVT-KDS97JEY"
                      value={clinicSettings.registrationNumber || ""}
                      onChange={(e) => setClinicSettings({ ...clinicSettings, registrationNumber: e.target.value })}
                      className="w-full text-xs font-bold text-emerald-950 px-3 py-2 border border-emerald-300 bg-emerald-50/40 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Call Hotline 1</label>
                    <input
                      type="text"
                      value={clinicSettings.phone1 || ""}
                      onChange={(e) => setClinicSettings({ ...clinicSettings, phone1: e.target.value })}
                      className="w-full text-xs px-3 py-2 border rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">Call Hotline 2</label>
                    <input
                      type="text"
                      value={clinicSettings.phone2 || ""}
                      onChange={(e) => setClinicSettings({ ...clinicSettings, phone2: e.target.value })}
                      className="w-full text-xs px-3 py-2 border rounded-xl"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold px-6 py-2.5 rounded-xl text-xs cursor-pointer shadow-xs"
                  >
                    Save Global WhatsApp & Hotline Settings
                  </button>
                </div>
              </form>

              {/* Active Clinic Locations Grid */}
              <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-xs space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-gray-100">
                  <h4 className="text-sm font-black text-gray-900 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-700" />
                    <span>Clinic Branches ({locations.length})</span>
                  </h4>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {locations.map((loc) => (
                    <div
                      key={loc.id}
                      className="p-5 rounded-2xl border border-gray-200 bg-white hover:border-emerald-300 transition-all space-y-3 flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-black uppercase text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                              {loc.town}
                            </span>
                            <h5 className="text-sm font-black text-gray-900 mt-1">{loc.name}</h5>
                          </div>
                          {loc.isHeadquarters && (
                            <span className="bg-amber-100 text-amber-900 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-md border border-amber-200 shrink-0">
                              HQ
                            </span>
                          )}
                        </div>

                        <div className="text-xs text-gray-600 space-y-1">
                          <p className="font-semibold text-gray-800 flex items-start gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-gray-400 shrink-0 mt-0.5" />
                            <span>{loc.building}</span>
                          </p>
                          <p className="text-gray-500 pl-5">{loc.address}</p>
                        </div>

                        <div className="pt-2 border-t border-gray-100 space-y-1 text-xs">
                          <p className="text-gray-700 flex items-center gap-1.5">
                            <Phone className="w-3 h-3 text-emerald-700 shrink-0" />
                            <span className="font-medium">{loc.phone}</span>
                          </p>
                          <p className="text-gray-500 text-[11px] flex items-center gap-1.5">
                            <Clock className="w-3 h-3 text-gray-400 shrink-0" />
                            <span>{loc.workingHours}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-1.5 pt-3 border-t border-gray-100">
                        <button
                          onClick={() => {
                            setEditingLocation(loc);
                            setIsLocationModalOpen(true);
                          }}
                          className="p-2 text-gray-600 hover:text-emerald-700 hover:bg-gray-100 rounded-lg cursor-pointer"
                          title="Edit location"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteLocation(loc.id)}
                          className="p-2 text-gray-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                          title="Delete location"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: FAQS */}
          {activeUser.role === "admin" && activeTab === "faqs" && (
            <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs p-6 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-[#0b3d1d]">Frequently Asked Questions</h3>
                  <p className="text-xs text-gray-500">Manage patient questions</p>
                </div>
                <button
                  onClick={() => {
                    setEditingFaq({ question: "", answer: "", category: "General", order: faqs.length + 1 });
                    setIsFaqModalOpen(true);
                  }}
                  className="bg-[#0b3d1d] text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add FAQ</span>
                </button>
              </div>

              <div className="space-y-3">
                {faqs.map((faq) => (
                  <div key={faq.id} className="p-4 rounded-2xl border border-gray-200 bg-white flex items-start justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-bold uppercase bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md">
                        {faq.category}
                      </span>
                      <h4 className="text-sm font-black text-gray-900 mt-1">{faq.question}</h4>
                      <p className="text-xs text-gray-600 mt-1">{faq.answer}</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setEditingFaq(faq);
                          setIsFaqModalOpen(true);
                        }}
                        className="p-1.5 text-gray-600 hover:text-emerald-700"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteFaq(faq.id)}
                        className="p-1.5 text-gray-600 hover:text-rose-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: HERO & PHILOSOPHY CMS (First Homepage Section) */}
          {activeUser.role === "admin" && activeTab === "hero-cms" && (
            <div className="space-y-6">
              <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xs p-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-black text-[#0b3d1d]">Hero & Healing Philosophy Section</h3>
                  <p className="text-xs text-gray-500">
                    Customize the first homepage section&apos;s slideshow images, captions, headings, descriptions, and key pillars
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href="/"
                    target="_blank"
                    className="bg-emerald-50 hover:bg-emerald-100 text-[#0b3d1d] font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5 border border-emerald-200 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Preview Homepage</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleResetHeroContent}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Reset Default</span>
                  </button>
                </div>
              </div>

              {heroSuccessMsg && (
                <div className="p-3.5 bg-emerald-50 text-emerald-900 text-xs font-bold rounded-xl flex items-center gap-2 border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{heroSuccessMsg}</span>
                </div>
              )}

              <form onSubmit={handleSaveHeroContent} className="space-y-6">
                {/* Text & Descriptions Card */}
                <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-xs space-y-4">
                  <h4 className="text-sm font-black text-gray-900 border-b border-gray-100 pb-3">
                    Headings & Descriptions
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Script Subtitle (Top Accent)
                      </label>
                      <input
                        type="text"
                        required
                        value={heroContent.scriptSubtitle}
                        onChange={(e) =>
                          setHeroContent({ ...heroContent, scriptSubtitle: e.target.value })
                        }
                        placeholder="You Are What You Eat"
                        className="w-full text-xs font-medium px-3.5 py-2.5 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Main Heading
                      </label>
                      <input
                        type="text"
                        required
                        value={heroContent.heading}
                        onChange={(e) =>
                          setHeroContent({ ...heroContent, heading: e.target.value })
                        }
                        placeholder="The Essence of Our Healing Philosophy"
                        className="w-full text-xs font-bold px-3.5 py-2.5 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Paragraph 1{" "}
                      <span className="font-normal text-gray-400">
                        (Tip: use {"{{regNo}}"} to auto-insert the clinic registration number)
                      </span>
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={heroContent.paragraph1}
                      onChange={(e) =>
                        setHeroContent({ ...heroContent, paragraph1: e.target.value })
                      }
                      className="w-full text-xs font-medium px-3.5 py-2.5 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d] leading-relaxed"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-700 mb-1">
                      Paragraph 2 (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={heroContent.paragraph2}
                      onChange={(e) =>
                        setHeroContent({ ...heroContent, paragraph2: e.target.value })
                      }
                      className="w-full text-xs font-medium px-3.5 py-2.5 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d] leading-relaxed"
                    />
                  </div>
                </div>

                {/* Key Pillars Card */}
                <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-xs space-y-4">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                    <div>
                      <h4 className="text-sm font-black text-gray-900">Key Pillars (Checkmark List)</h4>
                      <p className="text-[11px] text-gray-500">Highlighted bullet points shown below the description</p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddHeroPillar}
                      className="bg-emerald-50 hover:bg-emerald-100 text-[#0b3d1d] font-bold py-2 px-3 rounded-xl text-xs flex items-center gap-1 cursor-pointer border border-emerald-200"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Pillar</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {heroContent.pillars.map((pillar, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <input
                          type="text"
                          value={pillar}
                          onChange={(e) => {
                            const updated = [...heroContent.pillars];
                            updated[idx] = e.target.value;
                            setHeroContent({ ...heroContent, pillars: updated });
                          }}
                          placeholder="Enter key highlight..."
                          className="flex-1 text-xs font-medium px-3.5 py-2 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d]"
                        />
                        <button
                          type="button"
                          onClick={() => handleRemoveHeroPillar(idx)}
                          className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                          title="Remove pillar"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Slideshow Images Card */}
                <div className="bg-white p-6 rounded-3xl border border-gray-200/80 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-3">
                    <div>
                      <h4 className="text-sm font-black text-gray-900">
                        Promotional Product Slideshow ({heroContent.slides.length})
                      </h4>
                      <p className="text-[11px] text-gray-500">
                        Recommended: 800×800 px transparent PNG or clean image. Uploaded photos are auto-compressed.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddHeroSlide}
                      className="bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold py-2 px-3.5 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Slide</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {heroContent.slides.map((slide, idx) => (
                      <div
                        key={slide.id || idx}
                        className="p-4 rounded-2xl border border-gray-200 bg-gray-50/50 space-y-3 flex flex-col justify-between"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-[10px] font-black uppercase bg-emerald-100 text-emerald-900 px-2.5 py-0.5 rounded-full">
                            Slide {idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveHeroSlide(idx)}
                            className="p-1.5 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                            title="Delete slide"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-3.5">
                          <div className="relative w-20 h-20 rounded-xl bg-white border border-gray-200 overflow-hidden shrink-0 flex items-center justify-center p-1.5">
                            {slide.image ? (
                              <img
                                src={slide.image}
                                alt={slide.alt || `Slide ${idx + 1}`}
                                className="w-full h-full object-contain"
                              />
                            ) : (
                              <ImageIcon className="w-6 h-6 text-gray-300" />
                            )}
                          </div>

                          <div className="flex-1 space-y-1.5">
                            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0b3d1d] hover:bg-[#124d26] text-white rounded-lg text-xs font-bold cursor-pointer transition-colors">
                              <Upload className="w-3.5 h-3.5" />
                              <span>
                                {uploadingSlideIndex === idx ? "Compressing..." : "Upload Image"}
                              </span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleHeroSlideImageUpload(idx, e)}
                                className="hidden"
                              />
                            </label>
                            <p className="text-[10px] text-gray-400">
                              PNG, JPG, WEBP (auto-compressed)
                            </p>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div>
                            <label className="block text-[11px] font-bold text-gray-600 mb-0.5">
                              Image URL / Path
                            </label>
                            <input
                              type="text"
                              value={slide.image}
                              onChange={(e) => {
                                const updated = [...heroContent.slides];
                                updated[idx] = { ...updated[idx], image: e.target.value };
                                setHeroContent({ ...heroContent, slides: updated });
                              }}
                              placeholder="/images/bottles.png or https://..."
                              className="w-full text-xs font-mono px-3 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:border-[#0b3d1d]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-gray-600 mb-0.5">
                              Badge Caption (Shown below slider)
                            </label>
                            <input
                              type="text"
                              value={slide.caption}
                              onChange={(e) => {
                                const updated = [...heroContent.slides];
                                updated[idx] = { ...updated[idx], caption: e.target.value };
                                setHeroContent({ ...heroContent, slides: updated });
                              }}
                              placeholder="100% Organic Formulations"
                              className="w-full text-xs font-medium px-3 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:border-[#0b3d1d]"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-bold text-gray-600 mb-0.5">
                              Image Alt Text (SEO)
                            </label>
                            <input
                              type="text"
                              value={slide.alt}
                              onChange={(e) => {
                                const updated = [...heroContent.slides];
                                updated[idx] = { ...updated[idx], alt: e.target.value };
                                setHeroContent({ ...heroContent, slides: updated });
                              }}
                              placeholder="Nature Vital Natural Remedies Cluster"
                              className="w-full text-xs font-medium px-3 py-2 bg-white border border-gray-200 rounded-xl outline-none focus:border-[#0b3d1d]"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="submit"
                    className="bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold px-7 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 shadow-md cursor-pointer transition-all"
                  >
                    <Save className="w-4 h-4 text-amber-300" />
                    <span>Save Hero & Philosophy Changes</span>
                  </button>
                </div>
              </form>
            </div>
          )}
        </main>
      </div>

      {/* ========================================================= */}
      {/* MODAL 1: DOCTOR DIAGNOSIS & REMEDY PRESCRIPTION MODAL     */}
      {/* ========================================================= */}
      {isDiagnosisModalOpen && diagnosingPatient && (
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-xs flex items-start justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-gray-100 my-6 sm:my-8">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-[#0b3d1d] flex items-center justify-center font-black">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-gray-900">
                    Clinical Diagnosis & Prescription
                  </h3>
                  <p className="text-xs text-gray-500">
                    Patient: <strong className="text-[#0b3d1d]">{diagnosingPatient.fullName}</strong> •{" "}
                    {diagnosingPatient.phone}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsDiagnosisModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Vitals & Triage Summary */}
            <div className="bg-[#f9faf9] p-4 rounded-2xl border border-emerald-100/70 space-y-2 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-[#0b3d1d]">
                  🌿 Presenting Condition: {diagnosingPatient.condition}
                </span>
                <span className="font-mono text-gray-600 font-semibold">
                  {diagnosingPatient.vitals || "BP: 120/80 mmHg • Temp: 36.8°C"}
                </span>
              </div>
              {diagnosingPatient.message && (
                <p className="text-gray-600 italic pt-1 border-t border-emerald-100/60">
                  &ldquo;{diagnosingPatient.message}&rdquo;
                </p>
              )}
            </div>

            <form onSubmit={handleSaveDiagnosis} className="space-y-4">
              {/* Clinical Notes & Findings */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Clinical Examination & Naturopathic Assessment *
                </label>
                <textarea
                  rows={3}
                  required
                  value={clinicalNotesInput}
                  onChange={(e) => setClinicalNotesInput(e.target.value)}
                  placeholder="Enter detailed clinical findings, etiology, and organ wellness status..."
                  className="w-full text-xs font-medium px-3.5 py-2.5 border rounded-xl bg-white text-gray-900 border-gray-300 outline-none focus:border-emerald-600"
                />
              </div>

              {/* Prescribed Remedies */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-bold text-gray-700">
                    Prescribe Botanical Remedies *
                  </label>
                  <span className="text-[10px] text-gray-400">Select or type remedies</span>
                </div>
                <input
                  type="text"
                  required
                  value={prescribedRemediesInput}
                  onChange={(e) => setPrescribedRemediesInput(e.target.value)}
                  placeholder="e.g. ClearBalance (Zero Fibroids) + Pelvic Cleanse Tea"
                  className="w-full text-xs font-semibold px-3.5 py-2.5 border rounded-xl bg-white text-gray-900 border-gray-300 outline-none focus:border-emerald-600"
                />

                {/* Quick Select Buttons from catalog */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {products.slice(0, 5).map((prod) => (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => {
                        if (!prescribedRemediesInput.includes(prod.name)) {
                          setPrescribedRemediesInput(
                            prescribedRemediesInput
                              ? `${prescribedRemediesInput} + ${prod.name}`
                              : prod.name
                          );
                        }
                      }}
                      className="text-[10px] bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-bold px-2 py-1 rounded-lg border border-emerald-200/60 transition-colors"
                    >
                      + {prod.name.split("(")[0].trim()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dosage Instructions */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Dosage & Administration Instructions *
                </label>
                <input
                  type="text"
                  required
                  value={dosageInstructionsInput}
                  onChange={(e) => setDosageInstructionsInput(e.target.value)}
                  placeholder="e.g. Take 2 capsules morning & 2 capsules evening with warm water"
                  className="w-full text-xs font-medium px-3.5 py-2.5 border rounded-xl bg-white text-gray-900 border-gray-300 outline-none focus:border-emerald-600"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsDiagnosisModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-bold text-xs hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#0b3d1d] hover:bg-[#124d26] text-white font-black px-6 py-2.5 rounded-xl text-xs shadow-xs flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Complete Diagnosis & Send to Pharmacy</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 2: NURSE PATIENT INTAKE & TRIAGE BOOKING MODAL       */}
      {/* ========================================================= */}
      {isNurseIntakeModalOpen && (
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-xs flex items-start justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-gray-100 my-6 sm:my-8">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center font-black">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-black text-gray-900">
                    Register & Book Patient for Doctor
                  </h3>
                  <p className="text-xs text-gray-500">
                    Records vitals and queues patient directly for Doctor Simon Kitusawa
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsNurseIntakeModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleRegisterPatient} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Patient Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={newPatientForm.fullName}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, fullName: e.target.value })}
                    className="w-full text-xs font-medium px-3.5 py-2.5 border rounded-xl bg-white text-gray-900 border-gray-300 outline-none focus:border-sky-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Phone Number *</label>
                  <input
                    type="text"
                    required
                    placeholder="+254 7XX XXX XXX"
                    value={newPatientForm.phone}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, phone: e.target.value })}
                    className="w-full text-xs font-medium px-3.5 py-2.5 border rounded-xl bg-white text-gray-900 border-gray-300 outline-none focus:border-sky-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Age</label>
                  <input
                    type="number"
                    placeholder="e.g. 35"
                    value={newPatientForm.age}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, age: e.target.value })}
                    className="w-full text-xs font-medium px-3.5 py-2.5 border rounded-xl bg-white text-gray-900 border-gray-300 outline-none focus:border-sky-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Gender</label>
                  <select
                    value={newPatientForm.gender}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, gender: e.target.value })}
                    className="w-full text-xs font-medium px-3.5 py-2.5 border rounded-xl bg-white text-gray-900 border-gray-300 outline-none focus:border-sky-600"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="patient@email.com"
                    value={newPatientForm.email}
                    onChange={(e) => setNewPatientForm({ ...newPatientForm, email: e.target.value })}
                    className="w-full text-xs font-medium px-3.5 py-2.5 border rounded-xl bg-white text-gray-900 border-gray-300 outline-none focus:border-sky-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Health Condition / Primary Chief Complaint *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hormonal Imbalance, Fibroids, High Blood Pressure, Diabetes"
                  value={newPatientForm.condition}
                  onChange={(e) => setNewPatientForm({ ...newPatientForm, condition: e.target.value })}
                  className="w-full text-xs font-medium px-3.5 py-2.5 border rounded-xl bg-white text-gray-900 border-gray-300 outline-none focus:border-sky-600"
                />
              </div>

              {/* Vitals Recording Section */}
              <div className="bg-sky-50/60 p-3.5 rounded-2xl border border-sky-100 space-y-2">
                <span className="text-[10px] font-black uppercase text-sky-950 block">
                  🩺 Vitals Taken at Triage:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-600">Blood Pressure</label>
                    <input
                      type="text"
                      value={newPatientForm.bp}
                      onChange={(e) => setNewPatientForm({ ...newPatientForm, bp: e.target.value })}
                      className="w-full text-xs font-mono px-2.5 py-1.5 bg-white border border-sky-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-600">Pulse / HR</label>
                    <input
                      type="text"
                      value={newPatientForm.pulse}
                      onChange={(e) => setNewPatientForm({ ...newPatientForm, pulse: e.target.value })}
                      className="w-full text-xs font-mono px-2.5 py-1.5 bg-white border border-sky-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-600">Temperature</label>
                    <input
                      type="text"
                      value={newPatientForm.temp}
                      onChange={(e) => setNewPatientForm({ ...newPatientForm, temp: e.target.value })}
                      className="w-full text-xs font-mono px-2.5 py-1.5 bg-white border border-sky-200 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-600">Weight</label>
                    <input
                      type="text"
                      value={newPatientForm.weight}
                      onChange={(e) => setNewPatientForm({ ...newPatientForm, weight: e.target.value })}
                      className="w-full text-xs font-mono px-2.5 py-1.5 bg-white border border-sky-200 rounded-lg"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Triage Notes</label>
                <textarea
                  rows={2}
                  placeholder="Any initial notes from patient intake..."
                  value={newPatientForm.triageNotes}
                  onChange={(e) => setNewPatientForm({ ...newPatientForm, triageNotes: e.target.value })}
                  className="w-full text-xs font-medium px-3.5 py-2 border rounded-xl bg-white text-gray-900 border-gray-300 outline-none focus:border-sky-600"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsNurseIntakeModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-bold text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#0b3d1d] hover:bg-[#124d26] text-white font-black px-6 py-2.5 rounded-xl text-xs shadow-xs cursor-pointer"
                >
                  Save & Queue for Doctor
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 3: PRODUCT ADD / EDIT MODAL                         */}
      {/* ========================================================= */}
      {isProductModalOpen && editingProduct && (
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-xs flex items-start justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-gray-100 my-6 sm:my-8">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div>
                <h3 className="text-base sm:text-lg font-black text-[#0b3d1d]">
                  {editingProduct.id ? "Edit Remedy Formulation" : "Add New Botanical Remedy"}
                </h3>
                <p className="text-[11px] text-gray-500">
                  Configure formulation details, imagery, inventory, and storefront badges
                </p>
              </div>
              <button
                onClick={() => setIsProductModalOpen(false)}
                className="p-1.5 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Remedy Name *</label>
                <input
                  type="text"
                  required
                  value={editingProduct.name || ""}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                  placeholder="e.g. ClearBalance (Zero Fibroids & Hormonal Balance)"
                  className="w-full text-xs font-medium px-3.5 py-2.5 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d] text-gray-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Price (KSh) *</label>
                  <input
                    type="number"
                    required
                    value={editingProduct.price || 0}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, price: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full text-xs font-medium px-3.5 py-2.5 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d] text-gray-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Stock Units</label>
                  <input
                    type="number"
                    value={editingProduct.stock ?? 0}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        stock: parseInt(e.target.value) || 0,
                        inStock: (parseInt(e.target.value) || 0) > 0,
                      })
                    }
                    className="w-full text-xs font-medium px-3.5 py-2.5 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d] text-gray-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Category</label>
                <select
                  value={editingProduct.categorySlug || INITIAL_CATEGORIES[0]?.slug}
                  onChange={(e) => {
                    const selectedCat = INITIAL_CATEGORIES.find((c) => c.slug === e.target.value);
                    setEditingProduct({
                      ...editingProduct,
                      categorySlug: e.target.value,
                      categoryName: selectedCat?.name || "General Health",
                    });
                  }}
                  className="w-full text-xs font-medium px-3.5 py-2.5 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d] text-gray-900"
                >
                  {INITIAL_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Remedy Picture / Image */}
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1.5">
                  Remedy Picture / Image
                </label>
                <div className="p-3.5 bg-gray-50/80 rounded-2xl border border-gray-200 space-y-3">
                  <div className="flex items-center gap-3.5">
                    <div className="relative w-16 h-16 rounded-xl bg-white border border-gray-200 overflow-hidden shrink-0 flex items-center justify-center p-1.5 shadow-2xs">
                      {editingProduct.image ? (
                        <img
                          src={editingProduct.image}
                          alt={editingProduct.name || "Preview"}
                          className="w-full h-full object-contain"
                        />
                      ) : (
                        <ImageIcon className="w-6 h-6 text-gray-300" />
                      )}
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="flex items-center gap-2">
                        <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0b3d1d] hover:bg-[#124d26] text-white rounded-lg text-xs font-bold cursor-pointer transition-colors shadow-xs">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload from Computer</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                          />
                        </label>

                        {editingProduct.image && (
                          <button
                            type="button"
                            onClick={() => setEditingProduct({ ...editingProduct, image: "" })}
                            className="text-xs text-rose-600 hover:text-rose-700 font-semibold px-2 py-1 rounded-md hover:bg-rose-50 cursor-pointer transition-colors"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      <p className="text-[10px] text-gray-400">Supported: PNG, JPG, WEBP (up to 5MB)</p>
                    </div>
                  </div>

                  <input
                    type="text"
                    placeholder="Or paste image URL (e.g. /images/products/...)"
                    value={editingProduct.image || ""}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, image: e.target.value })
                    }
                    className="w-full text-xs font-medium px-3 py-2 border rounded-xl bg-white text-gray-800 border-gray-200 outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={editingProduct.description || ""}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, description: e.target.value })
                  }
                  className="w-full text-xs font-medium px-3.5 py-2.5 bg-gray-50/70 border border-gray-200 rounded-xl outline-none focus:bg-white focus:border-[#0b3d1d] focus:ring-1 focus:ring-[#0b3d1d] text-gray-900 leading-relaxed"
                />
              </div>

              {/* Badges Toggle Cards */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    setEditingProduct({
                      ...editingProduct,
                      isFeatured: !editingProduct.isFeatured,
                    })
                  }
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-between cursor-pointer transition-all ${
                    editingProduct.isFeatured
                      ? "bg-emerald-50 border-emerald-500 text-emerald-900 ring-1 ring-emerald-500"
                      : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Featured in Shop</span>
                  </span>
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      editingProduct.isFeatured ? "bg-emerald-600 ring-2 ring-emerald-300" : "bg-gray-300"
                    }`}
                  />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setEditingProduct({
                      ...editingProduct,
                      isBestSeller: !editingProduct.isBestSeller,
                    })
                  }
                  className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-between cursor-pointer transition-all ${
                    editingProduct.isBestSeller
                      ? "bg-amber-50 border-amber-500 text-amber-900 ring-1 ring-amber-500"
                      : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span className="text-amber-600 text-xs">🔥</span>
                    <span>Best Seller Badge</span>
                  </span>
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      editingProduct.isBestSeller ? "bg-amber-500 ring-2 ring-amber-300" : "bg-gray-300"
                    }`}
                  />
                </button>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-gray-300 text-gray-700 font-bold text-xs hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#0b3d1d] hover:bg-[#124d26] text-white font-black px-6 py-2.5 rounded-xl text-xs cursor-pointer shadow-xs flex items-center gap-2 transition-colors"
                >
                  <Save className="w-3.5 h-3.5 text-emerald-300" />
                  <span>Save Remedy</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 4: FAQ MODAL                                        */}
      {/* ========================================================= */}
      {isFaqModalOpen && editingFaq && (
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-xs flex items-start justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-gray-100 my-6 sm:my-8">
            <h3 className="text-base font-black text-gray-900">
              {editingFaq.id ? "Edit FAQ" : "Add FAQ"}
            </h3>
            <form onSubmit={handleSaveFaq} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Question *</label>
                <input
                  type="text"
                  required
                  value={editingFaq.question || ""}
                  onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                  className="w-full text-xs font-medium px-3.5 py-2 border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Answer *</label>
                <textarea
                  rows={3}
                  required
                  value={editingFaq.answer || ""}
                  onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                  className="w-full text-xs font-medium px-3.5 py-2 border rounded-xl"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsFaqModalOpen(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-bold text-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#0b3d1d] text-white font-bold px-5 py-2 rounded-xl text-xs"
                >
                  Save FAQ
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 5: LOCATION MODAL                                   */}
      {/* ========================================================= */}
      {isLocationModalOpen && editingLocation && (
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-xs flex items-start justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-gray-100 my-6 sm:my-8">
            <h3 className="text-base font-black text-gray-900">
              {editingLocation.id ? "Edit Clinic Location" : "Add Clinic Location"}
            </h3>
            <form onSubmit={handleSaveLocation} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Town / City *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Machakos Town"
                    value={editingLocation.town || ""}
                    onChange={(e) => setEditingLocation({ ...editingLocation, town: e.target.value })}
                    className="w-full text-xs px-3 py-2 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Branch Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Machakos Consultation Hub"
                    value={editingLocation.name || ""}
                    onChange={(e) => setEditingLocation({ ...editingLocation, name: e.target.value })}
                    className="w-full text-xs px-3 py-2 border rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Building & Floor</label>
                  <input
                    type="text"
                    placeholder="e.g. Asante House, 1st Floor, Room 4"
                    value={editingLocation.building || ""}
                    onChange={(e) =>
                      setEditingLocation({ ...editingLocation, building: e.target.value })
                    }
                    className="w-full text-xs px-3 py-2 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Street Address / Landmark</label>
                  <input
                    type="text"
                    placeholder="e.g. Opposite Susu Center, Machakos Town"
                    value={editingLocation.address || ""}
                    onChange={(e) =>
                      setEditingLocation({ ...editingLocation, address: e.target.value })
                    }
                    className="w-full text-xs px-3 py-2 border rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Phone Line</label>
                  <input
                    type="text"
                    placeholder="+254 757 590 590 / +254 721 488 888"
                    value={editingLocation.phone || ""}
                    onChange={(e) => setEditingLocation({ ...editingLocation, phone: e.target.value })}
                    className="w-full text-xs px-3 py-2 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">WhatsApp (Digits)</label>
                  <input
                    type="text"
                    placeholder="254757590590"
                    value={editingLocation.whatsapp || ""}
                    onChange={(e) => setEditingLocation({ ...editingLocation, whatsapp: e.target.value })}
                    className="w-full text-xs px-3 py-2 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    placeholder="info@naturevitalcenter.com"
                    value={editingLocation.email || ""}
                    onChange={(e) => setEditingLocation({ ...editingLocation, email: e.target.value })}
                    className="w-full text-xs px-3 py-2 border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Working Hours</label>
                <input
                  type="text"
                  placeholder="Mon - Sat: 8:00 AM – 6:00 PM"
                  value={editingLocation.workingHours || ""}
                  onChange={(e) => setEditingLocation({ ...editingLocation, workingHours: e.target.value })}
                  className="w-full text-xs px-3 py-2 border rounded-xl"
                />
              </div>

              {/* Google Maps Links */}
              <div className="p-3.5 bg-emerald-50/60 rounded-2xl border border-emerald-100 space-y-3">
                <span className="text-[11px] font-black uppercase text-[#0b3d1d] block">
                  📍 Google Maps Links & Navigation
                </span>
                <div>
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">
                    Google Maps Embed URL (for interactive map view)
                  </label>
                  <input
                    type="text"
                    placeholder="https://maps.google.com/maps?q=...&output=embed"
                    value={editingLocation.mapEmbedUrl || ""}
                    onChange={(e) => setEditingLocation({ ...editingLocation, mapEmbedUrl: e.target.value })}
                    className="w-full text-xs px-3 py-2 bg-white border border-emerald-200 rounded-xl font-mono text-[11px]"
                  />
                  <p className="text-[10px] text-gray-500 mt-1">Leave blank to auto-generate from town/address.</p>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-700 mb-1">
                    Google Maps Directions Link (for &apos;Get Directions&apos; button)
                  </label>
                  <input
                    type="text"
                    placeholder="https://maps.google.com/?q=..."
                    value={editingLocation.mapDirectionsUrl || ""}
                    onChange={(e) => setEditingLocation({ ...editingLocation, mapDirectionsUrl: e.target.value })}
                    className="w-full text-xs px-3 py-2 bg-white border border-emerald-200 rounded-xl font-mono text-[11px]"
                  />
                </div>
              </div>

              {/* HQ Checkbox */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="isHeadquarters"
                  checked={editingLocation.isHeadquarters || false}
                  onChange={(e) => setEditingLocation({ ...editingLocation, isHeadquarters: e.target.checked })}
                  className="w-4 h-4 rounded text-emerald-700 focus:ring-emerald-500"
                />
                <label htmlFor="isHeadquarters" className="text-xs font-bold text-gray-800 cursor-pointer">
                  Mark as Main Headquarters / Clinic Centre
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsLocationModalOpen(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-bold text-gray-700 hover:bg-gray-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#0b3d1d] hover:bg-[#124d26] text-white font-bold px-6 py-2 rounded-xl text-xs cursor-pointer shadow-xs"
                >
                  Save Clinic Location
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 6: PRINT DAILY REPORT MODAL                         */}
      {/* ========================================================= */}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-xs flex items-start justify-center p-4 sm:p-6 overflow-y-auto print:static print:inset-auto print:p-0 print:bg-white print:block print:overflow-visible print:h-auto print:min-h-0">
          <div className="max-w-4xl w-full my-6 sm:my-8 space-y-4 print:my-0 print:space-y-0">
            {/* The 100% Authentic Canva Letterhead Document Paper */}
            <CanvaLetterheadSheet>
              {/* Daily KPI Summary Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-gray-50/90 p-4 rounded-2xl border border-gray-200/80 text-center">
                <div>
                  <span className="text-[10px] font-bold uppercase text-gray-500 block">Today&apos;s Patients</span>
                  <strong className="text-lg font-black text-gray-900">{consultations.length}</strong>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-gray-500 block">Pending Diagnosis</span>
                  <strong className="text-lg font-black text-amber-600">{pendingConsultations.length}</strong>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-gray-500 block">Completed Today</span>
                  <strong className="text-lg font-black text-emerald-700">{completedConsultations.length}</strong>
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase text-gray-500 block">Formulations Active</span>
                  <strong className="text-lg font-black text-[#0b3d1d]">{products.length}</strong>
                </div>
              </div>

              {/* Patients Table */}
              <div className="space-y-3">
                <h3 className="text-sm font-black text-gray-900">
                  Patient Roster & Botanical Prescriptions
                </h3>
                <div className="overflow-x-auto border border-gray-200 rounded-2xl bg-white">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-gray-100/80 text-gray-700 font-bold uppercase text-[10px]">
                      <tr>
                        <th className="py-2.5 px-3">#</th>
                        <th className="py-2.5 px-3">Patient Name</th>
                        <th className="py-2.5 px-3">Phone</th>
                        <th className="py-2.5 px-3">Vitals (Triage)</th>
                        <th className="py-2.5 px-3">Condition</th>
                        <th className="py-2.5 px-3">Doctor Prescription</th>
                        <th className="py-2.5 px-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {consultations.map((c, i) => (
                        <tr key={c.id} className="hover:bg-gray-50">
                          <td className="py-2.5 px-3 font-black text-[#0b3d1d]">{i + 1}</td>
                          <td className="py-2.5 px-3 font-bold text-gray-900">{c.fullName}</td>
                          <td className="py-2.5 px-3 text-gray-600">{c.phone}</td>
                          <td className="py-2.5 px-3 font-mono text-[11px] text-gray-700">
                            {c.vitals || "BP: 120/80 mmHg"}
                          </td>
                          <td className="py-2.5 px-3 text-gray-900">{c.condition}</td>
                          <td className="py-2.5 px-3 text-emerald-900 font-medium">
                            {c.prescribedRemedy || "Pending Diagnosis"}
                          </td>
                          <td className="py-2.5 px-3 font-bold">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] ${
                                c.status === "COMPLETED"
                                  ? "bg-emerald-100 text-emerald-900"
                                  : "bg-amber-100 text-amber-900"
                              }`}
                            >
                              {c.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Sign-off Strip */}
              <div className="grid grid-cols-2 gap-8 pt-4 border-t border-gray-200 text-xs">
                <div className="space-y-4">
                  <div className="text-gray-500 text-[11px]">Attending Medical Director:</div>
                  <div className="border-b border-gray-400 w-48 pb-1 font-bold text-gray-900">
                    Dr. Simon Kitusawa, N.D.
                  </div>
                </div>
                <div className="space-y-4 text-right">
                  <div className="text-gray-500 text-[11px]">Authorized Clinic Stamp:</div>
                  <div className="border-b border-gray-400 w-48 ml-auto pb-1 text-gray-400 italic">
                    Nature Vital Wellness Center
                  </div>
                </div>
              </div>
            </CanvaLetterheadSheet>

            {/* Actions (Hidden in Print) */}
            <div className="flex items-center justify-end gap-3 pt-2 print:hidden">
              <button
                type="button"
                onClick={() => setIsReportModalOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-700 font-bold text-xs hover:bg-gray-50 cursor-pointer shadow-xs"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="bg-[#00739c] hover:bg-[#005e80] text-white font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-sm cursor-pointer active:scale-95"
              >
                <Printer className="w-4 h-4" />
                <span>Print Daily Report</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 7: PRINTABLE PATIENT PRESCRIPTION MODAL             */}
      {/* ========================================================= */}
      {isPrescriptionModalOpen && selectedPrescriptionPatient && (
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-xs flex items-start justify-center p-4 sm:p-6 overflow-y-auto print:static print:inset-auto print:p-0 print:bg-white print:block print:overflow-visible print:h-auto print:min-h-0">
          <div className="max-w-3xl w-full my-6 sm:my-8 space-y-4 print:my-0 print:space-y-0">
            {/* The 100% Authentic Canva Letterhead Document Paper */}
            <CanvaLetterheadSheet>
              {/* Document Title */}
              <div className="text-center py-1.5 bg-[#00739c] text-white rounded-xl font-black text-xs uppercase tracking-wider shadow-2xs">
                Official Naturopathic Consultation & Prescription Record
              </div>

              {/* Patient Data Strip */}
              <div className="bg-sky-50/70 p-4 rounded-2xl border border-sky-200/60 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 block">Patient Name</span>
                  <strong className="text-gray-900 text-sm">{selectedPrescriptionPatient.fullName}</strong>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 block">Phone</span>
                  <span className="text-gray-900 font-mono font-semibold">{selectedPrescriptionPatient.phone}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 block">Demographics</span>
                  <span className="text-gray-900 font-medium">
                    {selectedPrescriptionPatient.age ? `${selectedPrescriptionPatient.age} yrs` : "Adult"} •{" "}
                    {selectedPrescriptionPatient.gender || "Female"}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-gray-500 block">Date of Visit</span>
                  <span className="text-gray-900 font-bold">
                    {new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                </div>
              </div>

              {/* Vitals Strip */}
              <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-200 text-xs">
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-500 block mb-1">
                  Triage Recorded Vital Signs:
                </span>
                <div className="font-mono font-bold text-gray-800 text-xs">
                  {selectedPrescriptionPatient.vitals || "BP: 120/80 mmHg | Pulse: 72 bpm | Temp: 36.8°C | Weight: 65 kg"}
                </div>
                {selectedPrescriptionPatient.message && (
                  <div className="text-[11px] text-gray-600 italic mt-1.5 pt-1.5 border-t border-gray-200">
                    Chief Complaint: &ldquo;{selectedPrescriptionPatient.message}&rdquo;
                  </div>
                )}
              </div>

              {/* Clinical Assessment */}
              <div className="space-y-1 text-xs">
                <span className="text-[10px] font-black uppercase tracking-wider text-gray-500 block">
                  Doctor Naturopathic Diagnosis & Clinical Findings:
                </span>
                <div className="p-3.5 bg-white rounded-xl border border-gray-200 text-gray-900 font-medium leading-relaxed">
                  {selectedPrescriptionPatient.diagnosisNotes ||
                    `Patient presented with symptoms corresponding to ${selectedPrescriptionPatient.condition}. Comprehensive naturopathic protocol formulated to address root cellular and metabolic causes.`}
                </div>
              </div>

              {/* Prescribed Remedy & Dosage Protocol */}
              <div className="space-y-1.5">
                <div className="text-[#00739c] font-black text-xs uppercase tracking-wide">
                  Prescribed Botanical Herbal Therapy & Protocol:
                </div>
                <div className="p-4 rounded-2xl bg-sky-50/80 border-2 border-sky-200/80 space-y-2 text-xs">
                  <div className="text-sm font-black text-[#00739c] flex items-center gap-2">
                    <Pill className="w-4 h-4 text-[#00739c] shrink-0" />
                    <span>{selectedPrescriptionPatient.prescribedRemedy || "Targeted Botanical Formulation Protocol"}</span>
                  </div>
                </div>
              </div>

              {/* Doctor Signature & Stamp */}
              <div className="flex items-center justify-between pt-5 border-t-2 border-gray-200 text-xs">
                <div>
                  <div className="text-[11px] text-gray-500">Attending Naturopath:</div>
                  <div className="font-black text-gray-900 text-sm mt-0.5">Dr. Simon Kitusawa</div>
                  <div className="text-[10px] text-[#00739c] font-bold">Medical Director • Nature Vital Clinic</div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-gray-500">Authorized Clinic Seal:</div>
                  <div className="w-36 h-12 border-2 border-dashed border-[#00739c]/60 rounded-xl mt-1 flex items-center justify-center text-[10px] text-[#00739c] font-serif font-black tracking-wider bg-sky-50/50">
                    VERIFIED CLINIC
                  </div>
                </div>
              </div>
            </CanvaLetterheadSheet>

            {/* Actions (Hidden in Print) */}
            <div className="flex items-center justify-end gap-3 pt-2 print:hidden">
              <button
                type="button"
                onClick={() => setIsPrescriptionModalOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-700 font-bold text-xs hover:bg-gray-50 cursor-pointer shadow-xs"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="bg-[#00739c] hover:bg-[#005e80] text-white font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-2 shadow-sm cursor-pointer active:scale-95"
              >
                <Printer className="w-4 h-4" />
                <span>Print Official Prescription / Save PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 8: DISEASE ADD / EDIT MODAL                          */}
      {/* ========================================================= */}
      {isDiseaseModalOpen && editingCategory && (
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-xs flex items-start justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-gray-100 my-6 sm:my-8">
            <h3 className="text-base font-black text-gray-900">
              {editingCategory.id ? "Edit Disease Condition" : "Add Disease & Condition"}
            </h3>
            <form onSubmit={handleSaveCategory} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Disease / Condition Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Hormonal Imbalance & Fibroids"
                  value={editingCategory.name || ""}
                  onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                  className="w-full text-xs font-medium px-3.5 py-2.5 border rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Description *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Clinical background, etiology, and recommended botanical therapies..."
                  value={editingCategory.description || ""}
                  onChange={(e) => setEditingCategory({ ...editingCategory, description: e.target.value })}
                  className="w-full text-xs font-medium px-3.5 py-2.5 border rounded-xl"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsDiseaseModalOpen(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-bold text-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#0b3d1d] text-white font-bold px-5 py-2 rounded-xl text-xs cursor-pointer"
                >
                  Save Disease
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 9: STAFF USER ADD / EDIT MODAL                      */}
      {/* ========================================================= */}
      {isUserModalOpen && editingStaffUser && (
        <div className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-xs flex items-start justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-5 shadow-2xl border border-gray-100 my-6 sm:my-8">
            <h3 className="text-base font-black text-gray-900">
              {editingStaffUser.id ? "Edit Staff User Account" : "Add New Clinic Staff User"}
            </h3>
            <form onSubmit={handleSaveStaffUser} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Dr. Jane Wanjiku"
                  value={editingStaffUser.name || ""}
                  onChange={(e) => setEditingStaffUser({ ...editingStaffUser, name: e.target.value })}
                  className="w-full text-xs font-medium px-3.5 py-2.5 border rounded-xl"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Email *</label>
                  <input
                    type="email"
                    required
                    placeholder="staff@clinic.com"
                    value={editingStaffUser.email || ""}
                    onChange={(e) => setEditingStaffUser({ ...editingStaffUser, email: e.target.value })}
                    className="w-full text-xs font-medium px-3.5 py-2.5 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Username *</label>
                  <input
                    type="text"
                    required
                    placeholder="doctor2"
                    value={editingStaffUser.username || ""}
                    onChange={(e) => setEditingStaffUser({ ...editingStaffUser, username: e.target.value })}
                    className="w-full text-xs font-medium px-3.5 py-2.5 border rounded-xl"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Staff Role *</label>
                  <select
                    value={editingStaffUser.role || "doctor"}
                    onChange={(e) =>
                      setEditingStaffUser({
                        ...editingStaffUser,
                        role: e.target.value as any,
                      })
                    }
                    className="w-full text-xs font-medium px-3.5 py-2.5 border rounded-xl"
                  >
                    <option value="doctor">Doctor</option>
                    <option value="nurse">Nurse / Receptionist</option>
                    <option value="pharmacy">Pharmacy Dispensary</option>
                    <option value="admin">System Administrator</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">Title / Designation</label>
                  <input
                    type="text"
                    placeholder="e.g. Consulting Naturopath"
                    value={editingStaffUser.title || ""}
                    onChange={(e) => setEditingStaffUser({ ...editingStaffUser, title: e.target.value })}
                    className="w-full text-xs font-medium px-3.5 py-2.5 border rounded-xl"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsUserModalOpen(false)}
                  className="px-4 py-2 rounded-xl border text-xs font-bold text-gray-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#0b3d1d] text-white font-bold px-5 py-2 rounded-xl text-xs cursor-pointer"
                >
                  Save Staff Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
