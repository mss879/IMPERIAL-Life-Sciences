import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import { SITE_URL, CONTACT_EMAIL, baseOpenGraph } from "../shared-metadata";

export const metadata: Metadata = {
  title: "Contact — Partner With Imperial Life Sciences in Colombo",
  description:
    "Get in touch with Imperial Life Sciences' Colombo head office to discuss NMRA registration, importation, GDP warehousing, and island-wide pharmaceutical distribution partnerships in Sri Lanka.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Imperial Life Sciences | Colombo, Sri Lanka",
    description:
      "Reach our Colombo head office to develop synergistic healthcare distribution relationships built on trust, compliance, and transparency.",
    url: `${SITE_URL}/contact`,
    type: "website",
    ...baseOpenGraph,
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Imperial Life Sciences | Colombo, Sri Lanka",
    description:
      "Reach our Colombo head office to develop synergistic healthcare distribution relationships built on trust, compliance, and transparency.",
    images: ["/og/og-default.jpg"],
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${SITE_URL}/contact#webpage`,
      url: `${SITE_URL}/contact`,
      name: "Contact Imperial Life Sciences",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      mainEntity: {
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_EMAIL,
        areaServed: "LK",
        availableLanguage: ["en", "si", "ta"],
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Contact", item: `${SITE_URL}/contact` },
      ],
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      <ContactClient />
    </>
  );
}
