import type { Metadata } from "next";
import { Syne, Caveat, Outfit } from "next/font/google";
import "./globals.css";
import "lenis/dist/lenis.css";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import MusicWidget from "@/components/MusicWidget";
import Navbar from "@/components/Navbar";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "Purvansh Naradasu | CSE Student, Filmmaker, AI & IoT Developer",
  description: "Official portfolio of Purvansh Naradasu. Building cutting-edge IoT systems, AI algorithms, and immersive cinematic films. SRM AP University Computer Science student.",
  keywords: ["Purvansh Naradasu", "Purvansh", "Portfolio", "SRM AP", "Filmmaker", "AI Developer", "IoT Developer", "BinSync", "Zero Leftovers"],
  openGraph: {
    title: "Purvansh Naradasu | CSE Student, Filmmaker, AI & IoT Developer",
    description: "Official portfolio of Purvansh Naradasu. Building cutting-edge IoT systems, AI algorithms, and immersive cinematic films.",
    type: "website",
    locale: "en_US",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${outfit.variable} ${syne.variable} ${caveat.variable} font-outfit antialiased bg-black text-white selection:bg-accent-blue selection:text-white overflow-x-hidden`}
      >
        <Preloader />
        <CustomCursor />
        <MusicWidget />
        <div className="grain-overlay" />
        <SmoothScroll>
          <Navbar />
          <main className="relative min-h-screen">
            {children}
          </main>
        </SmoothScroll>
      </body>
    </html>
  );
}
