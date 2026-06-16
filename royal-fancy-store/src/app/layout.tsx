import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { store } from "@/lib/constants";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Royal Fancy Store | Premium Fancy & Lifestyle Shopping",
    template: "%s | Royal Fancy Store"
  },
  description: "Shop fashion jewellery, cosmetics, bags, gifts, kids fancy items, and accessories from Royal Fancy Store in Chirala.",
  keywords: ["Royal Fancy Store", "Chirala fancy store", "fashion jewellery", "cosmetics", "gifts", "ecommerce"],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: {
    title: "Royal Fancy Store",
    description: "Premium online fancy store with UPI, COD, WhatsApp orders, and fast local support.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <a
          href={`https://wa.me/${process.env.NEXT_PUBLIC_STORE_WHATSAPP_NUMBER || store.whatsapp}`}
          className="fixed bottom-5 right-5 z-50 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-soft"
          aria-label="Chat on WhatsApp"
        >
          WhatsApp
        </a>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
