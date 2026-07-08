import type { Metadata } from "next";
import ScrollReveal from "../components/ScrollReveal";
import Link from "next/link";
import { SITE_URL, baseOpenGraph } from "../shared-metadata";

export const metadata: Metadata = {
  title: "Services — NMRA Registration, Import Clearing & GDP Warehousing",
  description:
    "Imperial Life Sciences' pharmaceutical services and portfolio: NMRA registration, importation & clearing, GDP-compliant warehousing, supply-chain management, promotions, and specialty product categories in Sri Lanka.",
  keywords: [
    "Pharmaceutical Registration Sri Lanka",
    "NMRA Dossier Submission",
    "GDP Warehousing Colombo",
    "Importation and Clearing",
    "Pharmaceutical Supply Chain Management",
    "Specialty Pharmaceuticals",
  ],
  alternates: {
    canonical: "/products",
  },
  openGraph: {
    title: "Pharmaceutical Services & Product Portfolio | Imperial Life Sciences",
    description:
      "NMRA registration, import clearing, GDP warehousing, supply-chain management, and specialty product categories across Sri Lanka's healthcare channels.",
    url: `${SITE_URL}/products`,
    type: "website",
    ...baseOpenGraph,
  },
  twitter: {
    card: "summary_large_image",
    title: "Pharmaceutical Services & Product Portfolio | Imperial Life Sciences",
    description:
      "NMRA registration, import clearing, GDP warehousing, supply-chain management, and specialty product categories across Sri Lanka's healthcare channels.",
    images: ["/og/og-default.jpg"],
  },
};

// Service names/descriptions mirrored for structured data (kept in sync with
// the `serviceDetails` rendered below).
const serviceList = [
  "Pharmaceutical Registration",
  "Importation & Clearing",
  "GDP-Compliant Warehousing",
  "Supply Chain Management",
  "Promotions & Marketing",
  "Island-wide Distribution",
];

const productsJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/products#webpage`,
      url: `${SITE_URL}/products`,
      name: "Pharmaceutical Services & Product Portfolio",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "OfferCatalog",
      name: "Pharmaceutical Services",
      itemListElement: serviceList.map((name) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
          provider: { "@id": `${SITE_URL}/#organization` },
          areaServed: { "@type": "Country", name: "Sri Lanka" },
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Products & Services", item: `${SITE_URL}/products` },
      ],
    },
  ],
};

export default function Products() {
  const serviceDetails = [
    {
      title: "Pharmaceutical Registration",
      desc: "Imperial Life Sciences offers professional registration of pharmaceuticals. We are equipped with the knowledge, market experience, and established arrangements to navigate NMRA guidelines for rapid and successful approvals.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
    },
    {
      title: "Importation & Clearing",
      desc: "Our fully integrated import team handles international procurement and local custom clearance, coordinating ports and regulatory procedures to ensure a seamless logistical flow.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
        </svg>
      ),
    },
    {
      title: "GDP-Compliant Warehousing",
      desc: "We manage safe, temperature-controlled warehousing equipped with continuous logs and monitoring. All operations adhere strictly to Good Distribution Practice (GDP) guidelines for pharmaceuticals.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
    },
    {
      title: "Supply Chain Management",
      desc: "Coordinating demand planning, procurement logistics, and lead-time optimization. Our infrastructure supports a robust operation designed to serve growing market demands without fail.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
        </svg>
      ),
    },
    {
      title: "Promotions & Marketing",
      desc: "Led by highly skilled promotional teams and medical representatives, we design objective-driven campaigns to build brand visibility and adoption across Sri Lanka's healthcare practitioners.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
        </svg>
      ),
    },
    {
      title: "Island-wide Distribution",
      desc: "We own extensive distribution networks covering both public state sectors and private retail pharmacies, providing consistent logistics to hospitals and clinics across Sri Lanka.",
      icon: (
        <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
        </svg>
      ),
    },
  ];

  const productCategories = [
    {
      name: "Cost-Effective Generics",
      desc: "Essential medicines imported from globally accredited manufacturing units, offering cost-effective therapeutic alternatives to Sri Lankan patients.",
      features: ["WHO-GMP Certified Sources", "Rigorous NMRA Quality Checks", "Accessible Price Points"],
    },
    {
      name: "Specialized Niche Pharmaceuticals",
      desc: "Complex formulations, specialty diagnostics, and niche molecular products targeting critical therapeutic areas.",
      features: ["Oncology & Immunology Support", "Advanced Delivery Profiles", "Cold-Chain Integrity Maintained"],
    },
    {
      name: "Diagnostics & Support Infrastructure",
      desc: "Medical devices, screening kits, and logistical hardware supporting laboratory and hospital diagnostics.",
      features: ["High Sensitivity Profiles", "Stable Technical Support", "Fully Log-Tracked Batches"],
    },
  ];

  return (
    <div className="relative w-full overflow-x-clip text-foreground font-body pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productsJsonLd) }}
      />

      {/* Background glowing gradients */}
      <div className="absolute top-[15%] left-[-10%] w-[45%] h-[45%] rounded-full bg-primary-container/10 blur-[130px] pointer-events-none aurora-blob" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/6 blur-[140px] pointer-events-none aurora-blob-slow" />

      {/* Main Container */}
      <main className="max-w-[1600px] mx-auto px-6 md:px-16 py-12 md:py-24 flex flex-col gap-24 md:gap-32">
        
        {/* Header Banner */}
        <section className="pt-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <ScrollReveal direction="down">
                <span className="text-[10px] font-label font-bold text-primary uppercase tracking-widest bg-slate-100 px-4 py-2 rounded-full border border-slate-200/50">
                  What We Offer
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-headline font-bold text-slate-800 mt-6 tracking-tight leading-[1.05]">
                  Pharmaceutical Products &amp; Services
                </h1>
              </ScrollReveal>
            </div>
            <div className="lg:col-span-7">
              <ScrollReveal direction="left" delay={0.15}>
                <p className="text-on-surface-variant text-lg sm:text-xl leading-relaxed font-body">
                  Equipped with knowledge, market experience, and modern technology, Imperial Life Sciences establishes fail-safe pharmaceutical supply networks across public and private channels in Sri Lanka.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Product Categories Section */}
        <section className="py-4">
          <div className="mb-14">
            <ScrollReveal direction="down">
              <span className="text-[10px] font-label font-bold text-primary uppercase tracking-widest">
                Our Categories
              </span>
              <h2 className="text-3xl sm:text-4xl font-headline font-bold text-slate-850 mt-2 tracking-tight">
                Pharmaceutical &amp; Healthcare Portfolio
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {productCategories.map((cat, index) => (
              <ScrollReveal key={cat.name} delay={index * 0.1} className="flex">
                <div className="bento-card-premium w-full p-10 flex-grow flex flex-col justify-between border border-slate-200/10 shadow-sm hover:border-slate-300/40">
                  <div>
                    <h3 className="text-xl font-headline font-bold text-slate-800 mb-4">{cat.name}</h3>
                    <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed mb-6 font-body">{cat.desc}</p>
                  </div>
                  <div className="border-t border-slate-100 pt-6 mt-6">
                    <ul className="flex flex-col gap-2.5 text-xs text-on-surface-variant font-body">
                      {cat.features.map((feat) => (
                        <li key={feat} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Skilful Services Detail Section */}
        <section className="py-4">
          <div className="mb-14 text-center">
            <ScrollReveal direction="down">
              <span className="text-[10px] font-label font-bold text-primary uppercase tracking-widest">
                Logistical Infrastructure
              </span>
              <h2 className="text-3xl sm:text-4xl font-headline font-bold text-slate-850 mt-2 tracking-tight">
                Our Services &amp; Capabilities
              </h2>
              <p className="text-on-surface-variant text-base mt-3 leading-relaxed font-body max-w-xl mx-auto">
                A fully integrated supply chain system supported by mobile assets, temperature controlled warehousing, and skilled personnel.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviceDetails.map((svc, index) => (
              <ScrollReveal key={svc.title} delay={index * 0.08} className="flex">
                <div className="bento-card-premium w-full p-10 flex-grow flex flex-col justify-between border border-slate-200/10 neon-glow-border shadow-sm">
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center mb-6 border border-emerald-100/20">
                      {svc.icon}
                    </div>
                    <h3 className="text-lg font-headline font-bold text-slate-800 mb-3">{svc.title}</h3>
                    <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed font-body">{svc.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-4 max-w-4xl mx-auto w-full text-center">
          <ScrollReveal direction="down">
            <h2 className="text-3xl sm:text-4xl font-headline font-bold text-slate-800 tracking-tight">
              Partner with Imperial Life Sciences
            </h2>
            <p className="text-on-surface-variant text-base sm:text-lg mt-4 leading-relaxed max-w-xl mx-auto font-body">
              Consistently attracting and offering current, advanced, and effective pharmaceuticals that stakeholders rely on for delivering fail-safe outcomes.
            </p>
            <div className="mt-10">
              <Link
                href="/contact"
                className="bg-primary hover:bg-primary-dim text-white font-label font-bold text-[10px] tracking-widest uppercase px-8 py-4 rounded-full hover:scale-103 hover:shadow-md transition-all duration-350 inline-flex items-center gap-2"
              >
                Request Collaboration
              </Link>
            </div>
          </ScrollReveal>
        </section>

      </main>
      
    </div>
  );
}
