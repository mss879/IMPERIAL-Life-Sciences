import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "../components/ScrollReveal";
import { SITE_URL, baseOpenGraph } from "../shared-metadata";

export const metadata: Metadata = {
  title: "About Us — Our Vision, Mission & Quality Policy",
  description:
    "Get to know Imperial Life Sciences Pvt Ltd, a fully integrated healthcare company in Colombo. Discover our corporate vision, mission, quality policy, and team-led CSR built on trust, transparency, and integrity.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Imperial Life Sciences — Vision, Mission & Values",
    description:
      "A fully integrated healthcare company in Colombo, Sri Lanka, built on trust, transparency, and integrity.",
    url: `${SITE_URL}/about`,
    type: "website",
    ...baseOpenGraph,
  },
  twitter: {
    card: "summary_large_image",
    title: "About Imperial Life Sciences — Vision, Mission & Values",
    description:
      "A fully integrated healthcare company in Colombo, Sri Lanka, built on trust, transparency, and integrity.",
    images: ["/og/og-default.jpg"],
  },
};

const aboutJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about#webpage`,
      url: `${SITE_URL}/about`,
      name: "About Imperial Life Sciences",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      primaryImageOfPage: `${SITE_URL}/og/og-default.jpg`,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "About", item: `${SITE_URL}/about` },
      ],
    },
  ],
};

export default function About() {
  const missionPoints = [
    "To promote current, advanced and effective healthcare solutions for customers of all ages",
    "To make widely accessible reliable healthcare solutions at cost effective prices",
    "To realizing the full potential of our resources in the interest of developing stable healthcare solutions",
    "To develop long terms relations with our stake holders through committed relationships based on trust, transparency and integrity",
    "To share our success with all our stake holders and communities",
  ];

  const qualityPolicies = [
    {
      title: "Positive Difference",
      desc: "To develop relations and interactions that make a positive difference to our customers.",
    },
    {
      title: "Premium Quality & Value",
      desc: "To provide premium quality products and services of best value to our customers.",
    },
    {
      title: "Prompt Deliverance",
      desc: "To ensure the prompt and open deliverance of quality service and satisfaction.",
    },
    {
      title: "Continuous Improvement",
      desc: "To uphold and encourage continuous improvement in the interest of quality excellence.",
    },
  ];

  return (
    <div className="relative w-full overflow-x-clip text-foreground font-body pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />

      {/* Background visual glows */}
      <div className="absolute top-[5%] left-[-10%] w-[35%] h-[35%] rounded-full bg-primary-container/10 blur-[130px] pointer-events-none aurora-blob" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/6 blur-[140px] pointer-events-none aurora-blob-slow" />

      {/* Main Container */}
      <main className="max-w-[1600px] mx-auto px-6 md:px-16 py-12 md:py-24 flex flex-col gap-24 md:gap-32">
        
        {/* Header Block: Asymmetrical Layout with HQ Building Image */}
        <section className="pt-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <ScrollReveal direction="down">
                <span className="text-[10px] font-label font-bold text-primary uppercase tracking-widest bg-slate-100 px-4 py-2 rounded-full border border-slate-200/50">
                  Get to Know Us
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-headline font-bold text-slate-800 mt-6 tracking-tight leading-[1.05]">
                  About Imperial Life Sciences
                </h1>
                <p className="text-on-surface-variant text-lg sm:text-xl leading-relaxed font-body mt-6">
                  Imperial Life Sciences Pvt Ltd is an enthusiastic, fully integrated importer and distributor of healthcare products active in the Sri Lankan market.
                </p>
              </ScrollReveal>
            </div>
            
            <div className="lg:col-span-7">
              <ScrollReveal direction="left" delay={0.15}>
                <div className="bento-card-premium !p-0 aspect-[16/10] w-full overflow-hidden relative">
                  <div className="relative overflow-hidden w-full h-full">
                    <Image
                      src="/images/hq.webp"
                      alt="Imperial Life Sciences head office building in Colombo, Sri Lanka"
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 58vw"
                      priority
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Overview & Core Strength: Asymmetric Bento Grid */}
        <section className="py-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Block 1: Main narrative block */}
            <div className="lg:col-span-7 flex">
              <ScrollReveal direction="right" className="w-full flex">
                <div className="bento-card-premium bg-surface-lowest p-10 flex-1 flex flex-col justify-between border border-slate-200/10 shadow-sm">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase block mb-6">
                      BACKGROUND
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-headline font-bold text-slate-855 mb-6 tracking-tight">
                      Fully Integrated Distribution Network
                    </h2>
                    <p className="text-base font-body text-on-surface-variant leading-relaxed mb-6">
                      With our head office situated in Colombo, Sri Lanka, we promote and distribute a wide range of healthcare solutions, from cost-effective generics to specialized niche pharmaceuticals.
                    </p>
                    <p className="text-base font-body text-on-surface-variant leading-relaxed">
                      We support our partners at every step, from securing NMRA registrations and navigating compliance regulations, to managing port clearance logistics, GDP warehousing, and marketing.
                    </p>
                  </div>
                  <div className="mt-8 flex gap-3 text-[10px] font-label font-bold text-slate-600 uppercase tracking-widest">
                    <span>COLOMBO</span>
                    <span className="text-slate-300">•</span>
                    <span>ACTIVE ISLAND-WIDE</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Block 2: Interactive Team Value Card */}
            <div className="lg:col-span-5 flex">
              <ScrollReveal direction="left" delay={0.1} className="w-full flex">
                <div 
                  className="bento-card-premium text-white p-10 flex-1 flex flex-col justify-between relative overflow-hidden border-0"
                  style={{ backgroundColor: "#111827" }}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(105,246,184,0.12),rgba(0,0,0,0))]" />
                  
                  <span className="text-[9px] font-label font-bold text-primary-container tracking-widest uppercase">
                    Our Core Assets
                  </span>

                  <div>
                    <h3 className="text-2xl font-headline font-bold text-slate-100 mt-6 mb-4 leading-tight">
                      The Greatest Value is Our Team
                    </h3>
                    <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-body">
                      Sharing the values of trust, transparency, and integrity, our team members contribute to delivering healthcare objectives with personal accountability for quality.
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center text-[10px] font-label font-bold text-slate-400 tracking-wider">
                    <span>TEAM DEVELOPMENT</span>
                    <span className="text-emerald-400">ACTIVE LEARNING</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </section>

        {/* Vision & Mission Bento Layout */}
        <section className="py-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Vision Bento - 5 Cols */}
            <div className="lg:col-span-5 flex">
              <ScrollReveal direction="right" className="w-full flex">
                <div 
                  className="bento-card-premium text-white p-10 sm:p-12 flex flex-col justify-between shadow-lg shadow-emerald-950/10 relative overflow-hidden border-0"
                  style={{ backgroundColor: "var(--primary)" }}
                >
                  <div className="absolute top-[-10%] right-[-10%] w-48 h-48 rounded-full bg-emerald-500/20 blur-2xl pointer-events-none" />
                  
                  <div>
                    <span className="text-[10px] font-label font-bold uppercase tracking-widest text-emerald-200">
                      Corporate Vision
                    </span>
                    <h3 className="text-3xl font-headline font-bold mt-4 tracking-tight">Our Vision</h3>
                  </div>

                  <p className="text-xl sm:text-2xl font-medium leading-relaxed italic mt-12 relative z-10 font-body text-emerald-100">
                    &ldquo;We aspire to be the first choice for dependable healthcare solutions.&rdquo;
                  </p>
                </div>
              </ScrollReveal>
            </div>

            {/* Mission Bento - 7 Cols */}
            <div className="lg:col-span-7 flex">
              <ScrollReveal direction="left" delay={0.1} className="w-full flex">
                <div className="bento-card-premium bg-surface-lowest p-10 flex-1 flex flex-col justify-between border border-slate-200/10 shadow-sm">
                  <div>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest block mb-4 font-label">
                      Corporate Mission
                    </span>
                    <h3 className="text-2xl font-headline font-bold text-slate-800 tracking-tight mb-8">
                      Core Missions of Wellness
                    </h3>
                    <div className="flex flex-col gap-5">
                      {missionPoints.map((point, index) => (
                        <div key={index} className="flex items-start gap-4">
                          <div className="w-6 h-6 rounded-full bg-emerald-50 text-primary flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 border border-emerald-100/20">
                            ✓
                          </div>
                          <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed">{point}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </section>

        {/* Quality Policy Guidelines */}
        <section className="py-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <ScrollReveal direction="down">
              <span className="text-[10px] font-label font-bold text-primary uppercase tracking-widest font-label">
                Commitment to Quality
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-slate-850 mt-2 tracking-tight">
                Our Quality Policy Guidelines
              </h2>
              <p className="text-on-surface-variant text-base mt-4 leading-relaxed font-body">
                Imperial Life Sciences is committed to providing safe and efficient healthcare products that offer the best value and fulfillment to customers.
              </p>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {qualityPolicies.map((policy, index) => (
              <ScrollReveal key={policy.title} delay={index * 0.08} className="flex">
                <div className="bento-card-premium bg-surface-lowest p-8 flex-1 flex gap-6 border border-slate-200/10 shadow-sm hover:border-slate-300/40">
                  <div className="w-10 h-10 rounded-full bg-emerald-50 text-primary flex items-center justify-center font-headline font-bold text-sm shrink-0 border border-emerald-100/20">
                    0{index + 1}
                  </div>
                  <div>
                    <h3 className="text-base font-headline font-bold text-slate-800 mb-2">{policy.title}</h3>
                    <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed font-body">{policy.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Corporate Social Responsibility: Staggered Bento */}
        <section className="py-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            <div className="lg:col-span-5 flex flex-col justify-center gap-6">
              <ScrollReveal direction="right">
                <span className="text-[10px] font-label font-bold text-primary uppercase tracking-widest">
                  Giving Back
                </span>
                <h2 className="text-3xl sm:text-4xl font-headline font-bold text-slate-800 mt-2 tracking-tight">
                  Corporate Social Responsibility
                </h2>
                <p className="text-on-surface-variant text-base leading-relaxed font-body mt-4">
                  We believe that social responsibility should involve every employee in the company. Accordingly, CSR activities are developed around the daily responsibilities of our teams.
                </p>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-7 flex">
              <ScrollReveal direction="left" delay={0.1} className="w-full flex">
                <div className="bento-card-premium bg-gradient-to-br from-white to-slate-50/50 p-10 flex-1 flex flex-col sm:flex-row gap-6 items-start border border-slate-200/15 shadow-sm">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center font-bold text-primary shrink-0 border border-emerald-100/20 text-lg">
                    🌱
                  </div>
                  <div>
                    <h3 className="text-lg font-headline font-bold text-slate-850 mb-3">Team-Led CSR Activations</h3>
                    <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed font-body">
                      Our employees are divided into project teams based on their core daily responsibilities. This structural division allows teams to identify community development, public health, and ecological needs specific to their regional touchpoints and address them collaboratively.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </section>

      </main>
      
    </div>
  );
}
