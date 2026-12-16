import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ZESTDIO — Web Engineering & Design Studio",
  description:
    "We design and engineer custom websites, e-commerce platforms, and web applications for startups and growing businesses.",
};

export const viewport: Viewport = {
  themeColor: "#040b0d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="relative min-h-screen bg-[#040b0d] text-[#f4f7fb] antialiased selection:bg-[#38e8ff]/25 selection:text-white">
        {/* Fixed Dark Teal Studio Backdrop + Blueprint Grid + Grain */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div className="studio-bg absolute inset-0" />
          <div className="tech-grid absolute inset-0" />
          <div className="bg-noise absolute inset-0 opacity-[0.055]" />
        </div>

        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
