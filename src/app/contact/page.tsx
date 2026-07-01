import type { Metadata } from "next";
import ContactClient from "./ContactClient";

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
    url: "https://imperiallifesciences.com/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
