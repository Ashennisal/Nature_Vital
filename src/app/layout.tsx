import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import QuickViewModal from "@/components/QuickViewModal";
import ConsultationModal from "@/components/ConsultationModal";
import WhatsAppWidget from "@/components/WhatsAppWidget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Nature Vital Wellness Centre Kenya | 100% Organic Natural Medicine",
  description:
    "Your home for certified natural medicine in Kenya. Nurturing guidance & Dr. Simon Kitusawa expertise for Fibroids, Blood Pressure, Diabetes, Neuropathy & 72+ herbal remedies. Reg. No: PVT-KDS97JEY.",
  keywords: [
    "Nature Vital Wellness Center",
    "Dr Simon Kitusawa",
    "Natural medicine Kenya",
    "Herbal remedies Nairobi",
    "ClearBalance Fibroids",
    "BP Harmony",
    "Super Glucoherb diabetes",
    "Organic medicine Kenya",
  ],
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased min-h-screen flex flex-col bg-white text-gray-900 font-sans">
        <CartProvider>
          <Header />
          <main className="flex-1 pb-20 lg:pb-0">{children}</main>
          <Footer />
          <CartDrawer />
          <QuickViewModal />
          <ConsultationModal />
          <WhatsAppWidget />
        </CartProvider>
      </body>
    </html>
  );
}
