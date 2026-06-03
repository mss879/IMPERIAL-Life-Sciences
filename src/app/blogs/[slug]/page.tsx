"use client";

import { use } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "../../components/ScrollReveal";

interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface BlogPost {
  title: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  slug: string;
  excerpt: string;
  intro: string;
  sections: ArticleSection[];
  conclusion: string;
}

const blogPostsData: Record<string, BlogPost> = {
  "navigating-nmra-guidelines": {
    title: "Navigating NMRA Guidelines for Pharmaceutical Registration in Sri Lanka",
    date: "May 28, 2026",
    readTime: "6 min read",
    category: "Regulatory Affairs",
    image: "/images/blog_nmra.png",
    slug: "navigating-nmra-guidelines",
    excerpt: "Understanding the National Medicines Regulatory Authority (NMRA) guidelines is essential for successful market entry. We break down the key steps of dossier submission, quality evaluation, and registration clearance.",
    intro: "Securing approval for pharmaceuticals in Sri Lanka requires absolute alignment with the National Medicines Regulatory Authority (NMRA). As the governing body established under the Medicines Act, the NMRA maintains strict standards to ensure the safety, efficacy, and quality of medicines imported and distributed within the country.",
    sections: [
      {
        heading: "1. Dossier Compilation in CTD Format",
        paragraphs: [
          "Market authorization begins with compiling a comprehensive registration dossier. Sri Lanka follows the Common Technical Document (CTD) format, which compiles chemical, pharmaceutical, and biological data.",
          "Applicants must submit detailed dossiers showing stability studies, toxicology reports, and proof of manufacturing quality. Key required documentations include:"
        ],
        bullets: [
          "Certificate of Pharmaceutical Product (CoPP) conforming to WHO guidelines.",
          "Good Manufacturing Practice (GMP) certificate of the manufacturing plant.",
          "Free Sale Certificate from the country of origin.",
          "Complete stability data under Zone IVB conditions (30°C and 75% relative humidity)."
        ]
      },
      {
        heading: "2. Technical & Quality Evaluation",
        paragraphs: [
          "Once submitted, dossiers are evaluated by the NMRA's expert evaluation committee. This stage examines raw materials, chemical formulation stability, and packaging durability.",
          "In many cases, samples of the formulation must be sent to the National Medicines Quality Assurance Laboratory (NMQAL) for chemical analysis to verify that the active pharmaceutical ingredients (APIs) match the label claims."
        ]
      },
      {
        heading: "3. Local Representation & Licensing",
        paragraphs: [
          "Foreign manufacturers cannot submit applications directly to the NMRA. A local representative holding a valid Power of Attorney must act as the primary liaison.",
          "This Colombo-based partner handles all dossier filings, resolves queries, and holds the ultimate Import License on behalf of the principal manufacturer, ensuring legal compliance at every step."
        ]
      }
    ],
    conclusion: "Navigating these guidelines successfully requires localized expertise, constant regulatory follow-ups, and proactive dossier audits. Imperial Life Sciences acts as a dedicated partner, helping global manufacturers register therapeutics in Sri Lanka with transparency."
  },
  "importance-of-gdp-compliant-cold-chain": {
    title: "The Importance of GDP-Compliant Cold Chain Storage in Supply Logistics",
    date: "May 15, 2026",
    readTime: "5 min read",
    category: "Supply Chain",
    image: "/images/blog_coldchain.png",
    slug: "importance-of-gdp-compliant-cold-chain",
    excerpt: "Good Distribution Practices (GDP) ensure that imported pharmaceuticals maintain their quality throughout transport and storage. Explore how temperature-controlled warehousing safeguards efficacy from factory to pharmacy.",
    intro: "Modern medicine relies heavily on temperature-sensitive biopharmaceuticals, vaccines, and insulin. Without a robust, temperature-regulated cold-chain network, these life-saving therapeutics risk degradation. This is where Good Distribution Practices (GDP) become crucial.",
    sections: [
      {
        heading: "1. The GDP Framework for Pharmaceuticals",
        paragraphs: [
          "Good Distribution Practice (GDP) is a quality system dedicated to warehouse storage and distribution networks. It guarantees that medicine quality is monitored and maintained constant from the factory gate to the final clinical pharmacy.",
          "GDP compliance mandates that warehouses have specialized equipment, including temperature and humidity tracking logs, cleanrooms, and power backups."
        ]
      },
      {
        heading: "2. Climate-Controlled Warehousing Technology",
        paragraphs: [
          "A compliant warehouse goes beyond simple air conditioning. Temperature-controlled zones must match specific profiles:",
          "For example, cold rooms must maintain an active range of 2°C to 8°C, while controlled ambient storage must stay between 15°C and 25°C. To maintain this compliance, facilities require:"
        ],
        bullets: [
          "Continuous 24/7 digital temperature logging sensors placed at high, medium, and low levels.",
          "Calibrated warning systems that alert personnel instantly via SMS or email if values deviate.",
          "Dual generators and automated power switchovers to prevent outages during power disruptions.",
          "Regular temperature mapping validation conducted annually to discover potential hot spots."
        ]
      },
      {
        heading: "3. Cold-Chain Logistics Continuity",
        paragraphs: [
          "The chain doesn't stop at the warehouse door. GDP requires specialized refrigerated transport vans equipped with thermal boxes to move goods to hospitals and retail pharmacies island-wide.",
          "This ensures that the critical temperature profile remains unbroken, preserving chemical stability and ensuring patient safety."
        ]
      }
    ],
    conclusion: "Investing in GDP compliance is not just about regulatory approval; it is an ethical commitment to the patients receiving care. Our state-of-the-art warehousing in Colombo is built to meet global distribution standards."
  },
  "emerging-niche-pharmaceuticals": {
    title: "Emerging Niche Pharmaceuticals: Transforming Specialty Therapies in Colombo",
    date: "April 30, 2026",
    readTime: "8 min read",
    category: "Pharmaceutical Trends",
    image: "/images/blog_niche.png",
    slug: "emerging-niche-pharmaceuticals",
    excerpt: "From targeted immunotherapies to specialized diagnostics, niche pharmaceuticals are rising in demand. We outline their growth in the Sri Lankan market and what it means for healthcare accessibility.",
    intro: "The global pharmaceutical market is shifting from broad, block-buster drugs to specialized, niche formulations. Niche pharmaceuticals—such as targeted oncology molecules, orphan drugs, and specialized biotechnological items—are transforming the therapeutic landscape in Sri Lanka.",
    sections: [
      {
        heading: "1. The Rising Demand for Niche Therapeutics",
        paragraphs: [
          "Specialty medicines are designed to treat complex, chronic, or rare clinical conditions. Unlike common over-the-counter tablets, niche formulations require specialized handling, precise dosing guidelines, and targeted clinical marketing.",
          "In Colombo, healthcare providers are increasingly demanding access to advanced immunotherapies, oncology treatments, and critical care injections to meet global standard treatment guidelines."
        ]
      },
      {
        heading: "2. Overcoming Access Barriers in Local Markets",
        paragraphs: [
          "Introducing niche pharmaceuticals to Sri Lanka comes with unique supply chain challenges:",
          "First, the patient populations for rare therapies are small, meaning volume-based business models do not apply. Second, these specialized formulations are highly sensitive and require immediate cold-chain compliance upon landing. Overcoming these barriers involves:"
        ],
        bullets: [
          "Applying for fast-track regulatory clearance under NMRA guidelines for essential medications.",
          "Building integrated distributor channels that manage both compliance and direct hospital delivery.",
          "Structuring clinical education programs to brief doctors on the application of advanced biologicals."
        ]
      },
      {
        heading: "3. The Future of Patient-Centric Care",
        paragraphs: [
          "As local clinical infrastructure improves, accessing specialized diagnostics and targeted therapies will increase patient survival rates.",
          "Establishing reliable importation pipelines for these specialty items ensures that Sri Lankan patients receive global-standard medical treatments."
        ]
      }
    ],
    conclusion: "At Imperial Life Sciences, we are proud to bridge the gap between global biotech innovators and local healthcare providers, bringing specialized therapeutics to Sri Lanka with precision."
  },
  "optimizing-port-clearance": {
    title: "Optimizing Port Clearance for Life-Saving Therapeutics",
    date: "April 18, 2026",
    readTime: "7 min read",
    category: "Import Logistics",
    image: "/images/blog_port.png",
    slug: "optimizing-port-clearance",
    excerpt: "Navigating airport and seaport customs clearance processes efficiently is critical for cold-chain pharmaceutical imports. Learn how fast-track channels prevent delays for temperature-sensitive shipments.",
    intro: "When importing life-saving pharmaceuticals and temperature-sensitive biologicals, time is of the essence. Delays at the port of entry can lead to temperature excursions, damaging cargo value and disrupting local distribution. Optimizing port clearance is a core operational priority.",
    sections: [
      {
        heading: "1. The Clearance Bottleneck",
        paragraphs: [
          "Seaports and airports are busy environments with complex customs and compliance checks. For standard cargo, a delay of a few days is a minor inconvenience. For a vaccine batch, it is a critical threat.",
          "Clearing agents must manage multiple documents, coordinating with customs officers, port authorities, and food and drug inspectors to secure clearance before container temperatures fluctuate."
        ]
      },
      {
        heading: "2. Key Tactics for Fast-Track Clearance",
        paragraphs: [
          "Excellence in port clearance relies on preparation and proactive coordination. Successful logistics operations implement the following workflows:"
        ],
        bullets: [
          "Pre-clearance documentation: Submitting customs declarations and NMRA import clearances before the vessel lands.",
          "Coordination with cold-room terminals: Ensuring reefers are plugged into port power outlets immediately after unloading.",
          "Pre-scheduled customs examinations: Arranging for inspectors to evaluate pharmaceutical containers on a priority basis."
        ]
      },
      {
        heading: "3. Seamless Airport Transport Channels",
        paragraphs: [
          "For highly urgent or ultra-sensitive cargos, airport clearance at Bandaranaike International Airport is prioritized. Cargo is offloaded, inspected in climate-controlled airport warehouse bays, and loaded directly into our refrigerated vans within hours of landing."
        ]
      }
    ],
    conclusion: "By establishing dedicated clearance agents and coordinating closely with port cold-storage terminals, Imperial Life Sciences ensures imported pharmaceuticals are cleared swiftly and safely."
  },
  "modern-quality-assurance": {
    title: "Modern Quality Assurance in Pharmaceutical Supply Chains",
    date: "April 05, 2026",
    readTime: "6 min read",
    category: "Quality Control",
    image: "/images/blog_qa.png",
    slug: "modern-quality-assurance",
    excerpt: "Quality control is a continuous journey. Explore the strict protocols governing batch verification, warehouse climate logs, and supplier audits to maintain absolute efficacy.",
    intro: "In the pharmaceutical industry, quality assurance (QA) directly affects patient safety. When a patient takes a medication, they trust that the active ingredients are fully stable and free of contaminants. Maintaining this trust requires meticulous quality audits throughout the distribution journey.",
    sections: [
      {
        heading: "1. Continuous Temperature Audit Trails",
        paragraphs: [
          "A modern QA program begins with continuous data logging. Every shipment of medication is packed with smart USB temperature dataloggers that record climate metrics at regular intervals during transit.",
          "Upon arrival at our Colombo warehouse, QA officers retrieve and audit these dataloggers. Any temperature deviation outside the product's stable profile triggers a quarantine protocol, isolating the batch until the manufacturer clears its safety."
        ]
      },
      {
        heading: "2. Batch Verification & Expiry Controls",
        paragraphs: [
          "Once cleared, products are logged into our inventory management system. Our warehouse uses strict First-Expired, First-Out (FEFO) batch management guidelines:",
          "This tracking prevents short-dated stocks from entering distribution channels, protecting pharmacies and hospitals from receiving expired medications. Datalogging also makes recall management efficient in the rare event of a manufacturer alert."
        ]
      },
      {
        heading: "3. Supplier and Facility Audits",
        paragraphs: [
          "Quality assurance also extends to auditing our own operations. We run regular internal reviews of our cold rooms, vehicle fleets, and logistics workflows, ensuring our facilities comply with local NMRA rules and global GDP guidelines."
        ]
      }
    ],
    conclusion: "Quality assurance is not a final checkpoint; it is a continuous commitment embedded in our daily operations, ensuring that the healthcare solutions we distribute remain safe and effective."
  }
};

export default function BlogPostDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const post = blogPostsData[slug];

  if (!post) {
    notFound();
  }

  return (
    <div className="relative w-full bg-background text-foreground font-body pb-24">
      {/* Background glowing gradients */}
      <div className="absolute top-[8%] left-[-10%] w-[35%] h-[35%] rounded-full bg-primary-container/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/4 blur-[130px] pointer-events-none" />

      {/* Main Container */}
      <main className="max-w-[1200px] mx-auto px-6 md:px-16 py-12 md:py-16 flex flex-col gap-10">
        
        {/* Breadcrumbs */}
        <nav className="text-xs font-label uppercase tracking-widest text-slate-400 flex items-center gap-2">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/blogs" className="hover:text-primary transition-colors">Blogs</Link>
          <span>/</span>
          <span className="text-slate-600 font-bold truncate max-w-[200px] sm:max-w-xs">{post.category}</span>
        </nav>

        {/* Article Header Card */}
        <section className="flex flex-col gap-6">
          <ScrollReveal direction="down">
            <span className="px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-[9px] font-label font-bold tracking-widest uppercase border border-primary/20 w-fit">
              {post.category}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-slate-800 tracking-tight leading-[1.1] mt-4">
              {post.title}
            </h1>
            <div className="flex items-center gap-6 text-xs text-slate-450 font-body mt-4 border-b border-slate-100 pb-6">
              <span className="flex items-center gap-1.5">
                📅 {post.date}
              </span>
              <span className="text-slate-300">•</span>
              <span className="flex items-center gap-1.5">
                ⏱️ {post.readTime}
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-slate-400">Published by Imperial QA Team</span>
            </div>
          </ScrollReveal>
        </section>

        {/* Featured Image */}
        <section className="w-full">
          <ScrollReveal delay={0.1}>
            <div className="bento-card-premium !p-0 aspect-[16/9] w-full overflow-hidden relative shadow-lg">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover"
              />
            </div>
          </ScrollReveal>
        </section>

        {/* Article Body Content */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-6">
          
          {/* Main Article Content */}
          <div className="lg:col-span-8 flex flex-col gap-8 text-on-surface-variant text-base sm:text-lg leading-relaxed">
            <ScrollReveal delay={0.15}>
              <p className="font-body text-slate-700 text-lg sm:text-xl font-medium leading-relaxed border-l-4 border-primary pl-4 mb-4">
                {post.intro}
              </p>
            </ScrollReveal>

            {post.sections.map((section, idx) => (
              <ScrollReveal key={idx} delay={0.1 + idx * 0.05} className="flex flex-col gap-4">
                <h2 className="text-xl sm:text-2xl font-headline font-bold text-slate-800 tracking-tight mt-4">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="font-body text-slate-650">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5 mt-2 pl-4 list-none text-slate-650">
                    {section.bullets.map((b, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3">
                        <span className="text-primary font-bold mt-1 shrink-0">•</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </ScrollReveal>
            ))}

            <ScrollReveal delay={0.3} className="border-t border-slate-100 pt-8 mt-6">
              <h3 className="text-lg font-headline font-bold text-slate-800 mb-3">Conclusion</h3>
              <p className="font-body text-slate-650 italic">
                {post.conclusion}
              </p>
            </ScrollReveal>
          </div>

          {/* Right Sidebar CTA card */}
          <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-28 h-fit">
            <ScrollReveal delay={0.2} direction="left">
              <div className="bento-card-premium bg-slate-900 text-white p-8 flex flex-col justify-between border-0 shadow-lg relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(105,246,184,0.1),rgba(0,0,0,0))]" />
                
                <div className="relative z-10">
                  <span className="text-[9px] font-label font-bold text-primary-container tracking-widest uppercase block mb-4">
                    Partner With Us
                  </span>
                  <h3 className="text-xl font-headline font-bold text-white mb-3 tracking-tight">
                    Secure Sri Lankan Distribution
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-body mb-6">
                    Connect with our Colombo office to consult on NMRA guidelines, port clearance logistics, and GDP warehousing setups.
                  </p>
                </div>

                <div className="relative z-10 flex flex-col gap-3">
                  <Link
                    href="/contact"
                    className="w-full text-center bg-primary hover:bg-primary-dim text-white font-label font-bold text-[10px] tracking-widest uppercase py-3.5 rounded-full hover:scale-103 transition-all duration-350 shadow-md"
                  >
                    Get in Touch
                  </Link>
                  <Link
                    href="/about"
                    className="w-full text-center border border-white/20 hover:border-white/40 text-slate-350 hover:text-white font-label font-bold text-[10px] tracking-widest uppercase py-3.5 rounded-full backdrop-blur-sm transition-all duration-350"
                  >
                    Our Principles
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>

        </section>

      </main>
    </div>
  );
}
