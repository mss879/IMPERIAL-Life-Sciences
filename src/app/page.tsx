import HomeClient from "./HomeClient";

// Keep in sync with the FAQ list rendered in HomeClient. Emitted as FAQPage
// structured data so the answers are eligible for rich results in search.
const homeFaqs = [
  {
    q: "What is your regulatory compliance standing?",
    a: "Imperial Life Sciences conducts all activities in absolute compliance with the National Medicines Regulatory Authority (NMRA) of Sri Lanka. All our operations follow strict quality control and applicable national laws.",
  },
  {
    q: "How does the distribution network reach remote areas?",
    a: "With our head office in Colombo, we manage an extensive distribution logistics channel covering both private pharmacies and state healthcare sectors across all provinces of the island.",
  },
  {
    q: "Are the storage facilities GDP-compliant?",
    a: "Yes, our warehousing facilities are fully equipped with advanced temperature-controlled chambers, matching Good Distribution Practices (GDP) to ensure the safety and efficacy of imported pharmaceuticals.",
  },
  {
    q: "What partnership options exist for global manufacturers?",
    a: "We act as a fully integrated local partner offering registration, importation, promotion, marketing, and distribution. We build long-term, synergistic relationships based on trust and transparency.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HomeClient />
    </>
  );
}
