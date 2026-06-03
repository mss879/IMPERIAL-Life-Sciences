import type { Metadata } from "next";
import { Space_Grotesk, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-hanken-grotesk",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://imperiallifesciences.com"),
  title: "Imperial Life Sciences | Premium Healthcare & Pharmaceutical Distribution Sri Lanka",
  description: "Imperial Life Sciences Pvt Ltd is a leading GDP-compliant pharmaceutical importer and distributor in Sri Lanka. Partner with us for NMRA registration, cold-chain logistics, and island-wide medical supply.",
  keywords: [
    "Imperial Life Sciences",
    "Pharmaceutical Distribution Sri Lanka",
    "NMRA Registration",
    "GDP Cold Chain Storage",
    "Healthcare Importer Colombo",
    "Medical Supplies Sri Lanka",
    "Specialty Pharmaceuticals",
    "Colombo Medical Logistics"
  ],
  alternates: {
    canonical: "https://imperiallifesciences.com",
  },
  openGraph: {
    title: "Imperial Life Sciences | Premium Healthcare & Pharmaceutical Distribution",
    description: "GDP-compliant pharmaceutical importer and distributor in Sri Lanka. Securing the healthcare supply chain with absolute compliance and integrity.",
    url: "https://imperiallifesciences.com",
    siteName: "Imperial Life Sciences",
    images: [
      {
        url: "/images/hero_cleanroom.png",
        width: 1200,
        height: 630,
        alt: "Imperial Life Sciences Cold Chain Cleanroom Facility",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Imperial Life Sciences | Premium Healthcare & Pharmaceutical Distribution",
    description: "GDP-compliant pharmaceutical importer and distributor in Sri Lanka. Securing the healthcare supply chain with absolute compliance and integrity.",
    images: ["/images/hero_cleanroom.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${hankenGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-body pt-24 md:pt-36">
        <Navbar />
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
