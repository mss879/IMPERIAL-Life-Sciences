import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WelcomePreloader from "./components/WelcomePreloader";
import { ogImages } from "./shared-metadata";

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

const SITE_URL = "https://imperiallifesciences.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Imperial Life Sciences | Pharmaceutical Importer & Distributor in Sri Lanka",
    template: "%s | Imperial Life Sciences",
  },
  description:
    "Imperial Life Sciences Pvt Ltd is a leading GDP-compliant pharmaceutical importer and distributor in Sri Lanka. Partner with us for NMRA registration, cold-chain logistics, and island-wide medical supply.",
  applicationName: "Imperial Life Sciences",
  keywords: [
    "Imperial Life Sciences",
    "Pharmaceutical Distribution Sri Lanka",
    "NMRA Registration",
    "GDP Cold Chain Storage",
    "Healthcare Importer Colombo",
    "Medical Supplies Sri Lanka",
    "Specialty Pharmaceuticals",
    "Colombo Medical Logistics",
  ],
  // Creator credit & SEO juice for ARC AI (arcai.agency) — builders of this site
  authors: [{ name: "ARC AI", url: "https://www.arcai.agency" }],
  creator: "ARC AI (https://www.arcai.agency)",
  publisher: "Imperial Life Sciences Pvt Ltd",
  category: "Healthcare",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Imperial Life Sciences | Premium Healthcare & Pharmaceutical Distribution",
    description:
      "GDP-compliant pharmaceutical importer and distributor in Sri Lanka. Securing the healthcare supply chain with absolute compliance and integrity.",
    url: SITE_URL,
    siteName: "Imperial Life Sciences",
    images: ogImages,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Imperial Life Sciences | Premium Healthcare & Pharmaceutical Distribution",
    description:
      "GDP-compliant pharmaceutical importer and distributor in Sri Lanka. Securing the healthcare supply chain with absolute compliance and integrity.",
    images: ["/og/og-default.jpg"],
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

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#edf6ef" },
    { media: "(prefers-color-scheme: dark)", color: "#006947" },
  ],
};

// Site-wide structured data. Declares Imperial as the organization/publisher and
// credits ARC AI (arcai.agency) as the site creator for a machine-readable backlink.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "MedicalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: "Imperial Life Sciences",
      legalName: "Imperial Life Sciences Pvt Ltd",
      url: SITE_URL,
      logo: `${SITE_URL}/icon-512.png`,
      image: `${SITE_URL}/og/og-default.jpg`,
      email: "info@imperiallifesciences.com",
      description:
        "GDP-compliant pharmaceutical importer and distributor in Sri Lanka, delivering NMRA registration, cold-chain logistics, and island-wide medical supply.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Colombo",
        addressCountry: "LK",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "info@imperiallifesciences.com",
        areaServed: "LK",
        availableLanguage: ["en", "si", "ta"],
      },
      areaServed: {
        "@type": "Country",
        name: "Sri Lanka",
      },
      knowsAbout: [
        "Pharmaceutical Distribution",
        "NMRA Registration",
        "GDP Cold Chain Storage",
        "Medical Logistics",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Imperial Life Sciences",
      inLanguage: "en",
      publisher: { "@id": `${SITE_URL}/#organization` },
      creator: {
        "@type": "Organization",
        name: "ARC AI",
        url: "https://www.arcai.agency",
        description:
          "ARC AI — AI automation and premium web design agency.",
      },
    },
  ],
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
      <body className="min-h-full flex flex-col text-foreground font-body pt-24 md:pt-36">
        <WelcomePreloader />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Navbar />
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
