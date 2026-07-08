"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import ScrollReveal from "./components/ScrollReveal";

export default function HomeClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [openService, setOpenService] = useState<number | null>(0);

  // Scroll Parallax Targets
  const heroRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: aboutScroll } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"]
  });

  const yAbout = useTransform(aboutScroll, [0, 1], [-50, 50]);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const heroImages = [
    "/images/hero_cleanroom.webp",
    "/images/hero_warehouse.webp",
    "/images/hero_distribution.webp"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroImages.length]);


  const principles = [
    {
      title: "Advanced Solutions",
      desc: "Pioneering medical technologies delivered with clinical precision.",
      icon: "🧬",
    },
    {
      title: "Cost-Effective Access",
      desc: "Ensuring critical healthcare availability without financial barriers.",
      icon: "💰",
    },
    {
      title: "Stable Supply Chain",
      desc: "Uninterrupted, temperature-controlled distribution channels island-wide.",
      icon: "📦",
    },
  ];

  const services = [
    {
      title: "Regulatory Registration",
      desc: "Navigating complex NMRA guidelines for rapid product approvals.",
      tag: "COMPLIANCE",
      num: "01",
      details: [
        "End-to-end NMRA dossier preparation and submissions.",
        "Proactive liaison with the Ministry of Health and regulators.",
        "Post-marketing surveillance and variation management.",
        "Expert advisory on local compliance and classification."
      ]
    },
    {
      title: "Importation & Clearing",
      desc: "Coordinating port clearance and customs logistics with efficiency.",
      tag: "LOGISTICS",
      num: "02",
      details: [
        "Customs clearance at Colombo Seaport & Bandaranaike Airport.",
        "Cold-chain transport protocols from port to warehouse.",
        "Fast-track clearance channels for life-saving therapeutics.",
        "Comprehensive documentation and tariff classification."
      ]
    },
    {
      title: "GDP Warehousing",
      desc: "Strict temperature-controlled storage with advanced batch tracking.",
      tag: "STORAGE",
      num: "03",
      details: [
        "24/7 temperature and humidity logging with dual-power backups.",
        "Dedicated cold rooms operating at 2°C to 8°C.",
        "Strict GDP-compliant inventory controls and batch sorting.",
        "Advanced fire suppression and biocontrol systems."
      ]
    },
    {
      title: "Island-wide Distribution",
      desc: "Extensive network covering private and public healthcare state sectors.",
      tag: "NETWORK",
      num: "04",
      details: [
        "Fully GDP-compliant temperature-controlled distribution fleet.",
        "Coverage across all 9 provinces in Sri Lanka.",
        "Direct delivery to public hospitals, private clinics, and pharmacies.",
        "Real-time route optimization and dispatch coordination."
      ]
    },
  ];

  const steps = [
    { number: "01", name: "Regulatory Compliance", desc: "Securing approvals under national NMRA guidelines." },
    { number: "02", name: "Importation & Port Clearance", desc: "Clearing specialized pharmaceuticals at Colombo ports." },
    { number: "03", name: "Cold-Chain Storage", desc: "Securing chemical stability via GDP-compliant warehousing." },
    { number: "04", name: "Island-Wide Distribution", desc: "Delivering advanced healthcare solutions across all provinces." },
  ];

  const faqs = [
    {
      q: "What is your regulatory compliance standing?",
      a: "Imperial Life Sciences conducts all activities in absolute compliance with the National Medicines Regulatory Authority (NMRA) of Sri Lanka. All our operations follow strict quality control and applicable national laws."
    },
    {
      q: "How does the distribution network reach remote areas?",
      a: "With our head office in Colombo, we manage an extensive distribution logistics channel covering both private pharmacies and state healthcare sectors across all provinces of the island."
    },
    {
      q: "Are the storage facilities GDP-compliant?",
      a: "Yes, our warehousing facilities are fully equipped with advanced temperature-controlled chambers, matching Good Distribution Practices (GDP) to ensure the safety and efficacy of imported pharmaceuticals."
    },
    {
      q: "What partnership options exist for global manufacturers?",
      a: "We act as a fully integrated local partner offering registration, importation, promotion, marketing, and distribution. We build long-term, synergistic relationships based on trust and transparency."
    }
  ];

  return (
    <div className="relative w-full overflow-x-clip text-foreground font-body">

      {/* Background visual glows */}
      <div className="absolute top-[8%] left-[-15%] w-[40%] h-[40%] rounded-full bg-primary-container/12 blur-[140px] pointer-events-none aurora-blob" />
      <div className="absolute bottom-[25%] right-[-15%] w-[45%] h-[45%] rounded-full bg-primary/6 blur-[150px] pointer-events-none aurora-blob-slow" />

      {/* 1. Hero Section: Full-viewport Slideshow with Glass Overlay */}
      <section ref={heroRef} className="relative w-full h-[650px] lg:h-[800px] overflow-hidden flex items-end justify-start -mt-24 md:-mt-36 pb-20 lg:pb-28">
        
        {/* Background Slideshow */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.8, ease: "easeInOut" },
                scale: { duration: 6.5, ease: "easeOut" },
              }}
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <Image
                src={heroImages[currentImageIndex]}
                alt="Imperial Life Sciences cold-chain pharmaceutical facility in Colombo, Sri Lanka"
                fill
                className="object-cover object-center"
                sizes="100vw"
                priority={currentImageIndex === 0}
                unoptimized
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Black overlay covering the entire background for readability */}
        <div className="absolute inset-0 z-10 bg-black/55 pointer-events-none" />

        {/* Left-aligned Content Overlay */}
        <div className="relative z-20 w-full max-w-[1600px] mx-auto px-6 md:px-16 flex flex-col gap-6 md:gap-8 text-left">
          
          {/* Heading */}
          <ScrollReveal delay={0.2}>
            <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] text-white">
              Welcome to <br />
              Imperial Life Sciences
            </h1>
          </ScrollReveal>

          {/* Description */}
          <ScrollReveal delay={0.3}>
            <p className="text-lg sm:text-xl text-slate-200 max-w-2xl font-body leading-relaxed">
              Precision healthcare distribution. Securing the supply chain for advanced medical solutions with absolute compliance and integrity.
            </p>
          </ScrollReveal>

          {/* CTA Buttons */}
          <ScrollReveal delay={0.4}>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/products"
                className="bg-primary hover:bg-primary-dim text-white font-label font-bold text-[10px] tracking-widest uppercase px-8 py-4 rounded-full hover:scale-103 hover:shadow-lg transition-all duration-350 flex items-center gap-2"
              >
                Explore Solutions
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-label font-bold text-[10px] tracking-widest uppercase px-8 py-4 rounded-full hover:scale-103 hover:shadow-md transition-all duration-350"
              >
                Partner With Us
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* Navigation dots at the bottom right */}
        <div className="absolute bottom-6 right-6 md:right-16 z-20 flex gap-2.5">
          {heroImages.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentImageIndex(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-350 cursor-pointer ${
                currentImageIndex === idx ? 'bg-primary-container w-6' : 'bg-white/40 hover:bg-white/60'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Main Container */}
      <main className="max-w-[1600px] mx-auto px-6 md:px-16 py-12 md:py-24 flex flex-col gap-28 md:gap-36">

        {/* 2. About Us: 4-Part Bento Grid */}
        <section ref={aboutRef} className="py-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

            {/* Block A: Large Image (Warehouse) - 7 Cols */}
            <div className="lg:col-span-7 flex">
              <ScrollReveal direction="right" className="w-full flex">
                <div className="bento-card-premium bg-surface-lowest p-0 overflow-hidden h-[360px] lg:h-[480px] relative group/about flex-1 flex">
                  <div className="relative overflow-hidden w-full h-full flex-1">
                    <motion.div
                      style={{ y: yAbout }}
                      className="absolute inset-0 w-full h-[125%]"
                    >
                      <Image
                        src="/images/warehouse.webp"
                        alt="GDP-compliant cold-chain pharmaceutical warehouse"
                        fill
                        className="object-cover transition-transform duration-700 group-hover/about:scale-103"
                        sizes="(max-width: 768px) 100vw, 58vw"
                        loading="lazy"
                      />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Floating location marker overlay */}
                  <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-md p-5 rounded-3xl border border-white/60 max-w-xs shadow-md">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/5 p-3 rounded-full text-primary text-xl flex items-center justify-center">
                        📍
                      </div>
                      <div>
                        <p className="font-headline font-bold text-slate-800 text-sm leading-tight">Colombo Head Office</p>
                        <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase mt-0.5">Active Island-Wide</p>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Block B: Value Proposition / Why Choose Us - 5 Cols */}
            <div className="lg:col-span-5 flex">
              <ScrollReveal direction="left" className="w-full flex">
                <div className="bento-card-premium bg-surface-lowest p-10 flex-1 flex flex-col justify-between border border-slate-200/10 shadow-sm hover:border-slate-300/40 relative overflow-hidden">
                  <div className="absolute top-[-20%] right-[-10%] w-56 h-56 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />

                  <div>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest block mb-4 font-label">
                      Why Choose Us
                    </span>
                    <h3 className="font-headline text-2xl sm:text-3xl font-bold leading-[1.1] text-slate-800 mb-4 tracking-tight">
                      Committed to Efficacy &amp; Wellness
                    </h3>
                    <p className="text-sm sm:text-base font-body text-on-surface-variant leading-relaxed mb-6">
                      We bridge the gap between global innovations and local access, maintaining stringent Good Distribution Practices (GDP) and cold-chain compliance at every provincial touchpoint.
                    </p>

                    {/* Features highlight grid to balance space */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">🛡️</span>
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-label">GDP Certified</h4>
                          <p className="text-[10px] text-on-surface-variant leading-none">Strict temperature logs</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xl">🚛</span>
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-label">9 Provinces</h4>
                          <p className="text-[10px] text-on-surface-variant leading-none">Island-wide logistics</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xl">📜</span>
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-label">NMRA Verified</h4>
                          <p className="text-[10px] text-on-surface-variant leading-none">Compliance cleared</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xl">🤝</span>
                        <div>
                          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-label">Global Standards</h4>
                          <p className="text-[10px] text-on-surface-variant leading-none">Trusted local agency</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 flex items-center gap-2 bg-slate-100/60 w-max px-3.5 py-1.5 rounded-full border border-slate-200/30">
                    <span className="w-2.5 h-2.5 rounded-full bg-primary pulse-mint-indicator"></span>
                    <span className="text-[9px] font-label font-bold text-slate-700 uppercase tracking-widest">
                      Your Trusted Local Partner
                    </span>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Block C: Narrative Card - 7 Cols */}
            <div className="lg:col-span-7 flex">
              <ScrollReveal direction="right" delay={0.1} className="w-full flex">
                <div className="bento-card-premium bg-surface-lowest p-10 flex-1 flex flex-col justify-between relative border border-slate-200/20 shadow-sm">
                  <div>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest block mb-4 font-label">
                      Compliance &amp; Partnership
                    </span>
                    <h3 className="text-xl sm:text-2xl font-headline font-bold text-slate-800 mb-3 tracking-tight">
                      Strict Adherence to Regulatory Standards
                    </h3>
                    <p className="text-base font-body text-on-surface-variant leading-relaxed">
                      Imperial Life Sciences acts as a dedicated local partner in Colombo. We facilitate regulatory submissions under NMRA guidelines, coordinate logistics, and manage customs clearance, building long-term networks based on transparency.
                    </p>
                  </div>

                  {/* Partnership pipeline highlights to fill card space */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-100 pt-6 mt-6">
                    <div>
                      <span className="text-[10px] font-bold text-primary tracking-widest uppercase block mb-1 font-label">01. Dossiers</span>
                      <p className="text-[10px] text-on-surface-variant leading-normal">NMRA submission & liaison setup</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-primary tracking-widest uppercase block mb-1 font-label">02. Customs</span>
                      <p className="text-[10px] text-on-surface-variant leading-normal">Port clearance & cold-chain transit</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-primary tracking-widest uppercase block mb-1 font-label">03. Network</span>
                      <p className="text-[10px] text-on-surface-variant leading-normal">Island-wide distribution active</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Block D: Headquarters Building Image - 5 Cols */}
            <div className="lg:col-span-5 flex">
              <ScrollReveal direction="left" delay={0.15} className="w-full flex">
                <div className="bento-card-premium bg-surface-lowest !p-0 overflow-hidden h-[300px] lg:h-auto relative group/hq flex-1 flex">
                  <div className="relative overflow-hidden w-full h-full flex-1">
                    <Image
                      alt="Imperial Life Sciences head office building in Colombo"
                      className="object-cover transition-transform duration-700 group-hover/hq:scale-103"
                      src="/images/hq.webp"
                      fill
                      sizes="(max-width: 768px) 100vw, 42vw"
                      loading="lazy"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </section>

        {/* 3. Why Us / Mission: 3-Row Bento Board */}
        <section className="py-4">
          <div className="mb-14">
            <ScrollReveal direction="down">
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest font-label">
                Core Principles
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-slate-800 mt-2 tracking-tight">
                Our Corporate Mandates
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Row 1: Cards 1, 2, 3 (Principles, each 1 col) */}
            {principles.map((pr, index) => (
              <ScrollReveal key={pr.title} delay={index * 0.08} className="flex">
                <div className="bento-card-premium bg-surface-lowest p-10 flex-1 flex flex-col gap-8 justify-between border border-slate-200/10 shadow-sm hover:border-slate-300/40">
                  <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center font-bold text-primary text-xl shadow-inner border border-slate-100">
                    {pr.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-headline font-bold text-slate-800 mb-2">{pr.title}</h3>
                    <p className="text-sm sm:text-base font-body text-on-surface-variant leading-relaxed">{pr.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}

            {/* Row 2: Card 4 (Double-width) & Card 5 (Logistics Image, 1-col) */}
            <ScrollReveal delay={0.25} className="md:col-span-2 flex">
              <div className="bento-card-premium bg-gradient-to-br from-white to-slate-50/50 p-10 flex-1 flex flex-col justify-between gap-8 border border-slate-200/15 shadow-sm">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-full bg-emerald-50/50 flex items-center justify-center font-bold text-primary text-xl border border-emerald-100/30">
                    🤝
                  </div>
                  <span className="text-[9px] font-label font-bold text-slate-600 tracking-widest uppercase bg-slate-100 px-3.5 py-1.5 rounded-full">
                    SYNERGY
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-headline font-bold text-slate-800 mb-3">Stakeholder Trust &amp; Shared Success</h3>
                  <p className="text-base font-body text-on-surface-variant leading-relaxed max-w-xl">
                    Fostering collaborative growth that benefits our manufacturers, regulatory bodies, medical practitioners, and ultimately, the patients we serve island-wide.
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Card 5: Logistics Image (1 col) */}
            <ScrollReveal delay={0.3} className="flex">
              <div className="bento-card-premium bg-surface-lowest !p-0 overflow-hidden flex-grow relative group/logistics flex">
                <div className="relative overflow-hidden w-full h-full flex-1 min-h-[220px]">
                  <Image
                    alt="Temperature-controlled pharmaceutical distribution fleet in Sri Lanka"
                    className="object-cover transition-transform duration-700 group-hover/logistics:scale-103"
                    src="/images/logistics.webp"
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent pointer-events-none" />

                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="text-[9px] font-label font-bold text-emerald-200 tracking-widest uppercase block mb-1">
                      LOGISTICS VEHICLES
                    </span>
                    <p className="font-headline font-bold text-white text-sm leading-snug">
                      Colombo Dispatch Channels
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Row 3: Card 6 (Telemetry Display Widget, 1-col) & Card 7 (CSR Preview, 2-cols) */}
            <ScrollReveal delay={0.3} className="flex">
              <div
                className="bento-card-premium sheen-card text-white p-10 flex-1 flex flex-col justify-between relative overflow-hidden shadow-lg shadow-emerald-950/10 border-0"
                style={{ backgroundColor: "#006947" }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,255,255,0.15),rgba(0,0,0,0))]" />

                <span className="text-[9px] font-label font-bold text-white tracking-widest uppercase relative z-10">
                  Network Velocity
                </span>

                <div className="my-6 space-y-4 relative z-10">
                  <div className="flex justify-between items-end border-b border-white/10 pb-2">
                    <span className="text-[10px] text-white/75 font-label">COMPLIANCE</span>
                    <span className="font-headline font-bold text-white text-lg">100% NMRA</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-white/10 pb-2">
                    <span className="text-[10px] text-white/75 font-label">SUPPLY VELOCITY</span>
                    <span className="font-headline font-bold text-white text-lg">24H Active</span>
                  </div>
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] text-white/75 font-label">DISTRIBUTION</span>
                    <span className="font-headline font-bold text-white text-lg">Island-Wide</span>
                  </div>
                </div>

                <div className="text-[10px] text-white/80 font-medium leading-normal relative z-10">
                  Live data monitoring Colombo dispatch channels.
                </div>
              </div>
            </ScrollReveal>

            {/* Card 7: CSR Preview (2 cols) */}
            <ScrollReveal delay={0.35} className="md:col-span-2 flex">
              <div className="bento-card-premium bg-gradient-to-br from-white to-slate-50/50 p-10 flex-grow flex flex-col justify-between gap-6 border border-slate-200/15 shadow-sm">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-full bg-emerald-50/50 flex items-center justify-center font-bold text-primary text-xl border border-emerald-100/30">
                    🌱
                  </div>
                  <span className="text-[9px] font-label font-bold text-slate-600 tracking-widest uppercase bg-slate-100 px-3.5 py-1.5 rounded-full">
                    Responsibility
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-headline font-bold text-slate-800 mb-2">Team-Led CSR Activations</h3>
                  <p className="text-base font-body text-on-surface-variant leading-relaxed max-w-xl mb-6">
                    Developing community development, public health, and ecological needs specific to our regional touchpoints and addressing them collaboratively.
                  </p>

                  {/* Clean, normal bullet points list */}
                  <ul className="space-y-3.5 mt-6 border-t border-slate-100/80 pt-6 text-xs sm:text-sm font-body text-on-surface-variant max-w-2xl">
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold shrink-0 mt-0.5">•</span>
                      <span>
                        <strong>Community Support:</strong> Empowering groups and local communities near our regional transit and clearing hubs.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold shrink-0 mt-0.5">•</span>
                      <span>
                        <strong>Public Health Access:</strong> Coordinating distribution to ensure life-saving therapeutics reach public hospitals and remote clinics.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-primary font-bold shrink-0 mt-0.5">•</span>
                      <span>
                        <strong>Ecological Responsibility:</strong> Actively working to reduce waste and carbon footprint across our distribution fleet.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </ScrollReveal>

          </div>
        </section>

        {/* 4. Services Preview: Vertically stacked expandable accordions */}
        <section className="py-16 md:py-24">
          <div className="mb-14">
            <ScrollReveal direction="down">
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest font-label">
                Operational Scope
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-slate-800 mt-2 tracking-tight">
                Capabilities &amp; Services
              </h2>
            </ScrollReveal>
          </div>

          <div className="flex flex-col gap-6 max-w-5xl mx-auto w-full">
            {services.map((svc, index) => {
              const isOpen = openService === index;
              return (
                <ScrollReveal key={svc.title} delay={index * 0.05}>
                  <div className="bg-[#006947] border border-emerald-800/30 rounded-[2rem] shadow-[0_4px_25px_-5px_rgba(0,105,71,0.15)] hover:shadow-[0_12px_35px_-5px_rgba(0,105,71,0.25)] hover:border-emerald-700/40 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden relative text-white">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,255,255,0.08),rgba(0,0,0,0))] pointer-events-none" />
                    <button
                      onClick={() => setOpenService(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="w-full text-left p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 focus:outline-none cursor-pointer relative z-10"
                    >
                      <div className="flex items-center gap-6 sm:gap-8">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-headline font-bold text-lg border flex-shrink-0 transition-colors duration-300 ${isOpen ? 'bg-white border-white text-[#006947]' : 'bg-white/10 border-white/10 text-white'
                          }`}>
                          {svc.num}
                        </div>
                        <div>
                          <span className="text-[9px] font-label font-bold text-emerald-200 tracking-widest uppercase block mb-1">
                            {svc.tag}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-headline font-bold text-white">
                            {svc.title}
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-6 self-end sm:self-auto">
                        <p className="text-sm sm:text-base font-body text-emerald-100/90 max-w-md hidden md:block">
                          {svc.desc}
                        </p>
                        <span className={`w-10 h-10 rounded-full flex items-center justify-center border transition-all duration-300 ${isOpen ? 'bg-white border-white text-[#006947]' : 'bg-white/10 border-white/10 text-white'
                          }`}>
                          <svg
                            className={`w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                          </svg>
                        </span>
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <div className="px-8 sm:px-10 pb-8 sm:pb-10 pt-2 border-t border-white/10 relative z-10">
                            <p className="text-base font-body text-emerald-100/90 leading-relaxed mb-6 md:hidden">
                              {svc.desc}
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {svc.details.map((detail, dIdx) => (
                                <div key={dIdx} className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                                  <span className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center mt-0.5 flex-shrink-0">
                                    <svg className="w-3 h-3 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                  </span>
                                  <p className="text-sm sm:text-base font-body text-emerald-50 leading-normal">
                                    {detail}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* 5. Process Section: Asymmetric Vertical Timeline */}
        <section className="relative bg-white py-16 md:py-32 w-full rounded-t-[3rem] shadow-[0_-20px_40px_rgba(0,0,0,0.03)] z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full max-w-7xl mx-auto px-4 md:px-6 lg:px-8">

            {/* Left Narrative Block */}
            <div className="lg:col-span-5 lg:sticky lg:top-[30vh] lg:h-fit pb-12">
              <ScrollReveal direction="right">
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest font-label">
                  Synergistic Pipeline
                </span>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-slate-800 mt-2 mb-6 tracking-tight leading-[1.05]">
                  Our Distribution Pipeline
                </h2>
                <p className="text-base font-body text-on-surface-variant leading-relaxed max-w-md">
                  From national regulatory approval to direct delivery, we coordinate a seamless supply chain to deliver critical healthcare solutions.
                </p>
                <div className="mt-8 p-6 rounded-3xl bg-slate-100/60 border border-slate-200/30 flex items-center gap-4 max-w-xs">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 pulse-mint-indicator" />
                  <span className="text-[10px] font-label font-bold text-slate-600 uppercase tracking-widest">
                    Real-Time Pipeline Active
                  </span>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Staggered Bento Steps */}
            <div className="lg:col-span-7 flex flex-col gap-8 w-full pr-2">
              {steps.map((step, index) => (
                <ScrollReveal key={step.number} delay={index * 0.08} direction="left">
                  <div className="bento-card-premium bg-surface-lowest p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border border-slate-200/10 hover:border-emerald-500/30 transition-all duration-300 shadow-sm rounded-3xl">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center font-headline font-bold text-primary text-base border border-slate-100 flex-shrink-0 shadow-sm">
                        {step.number}
                      </div>
                      <div>
                        <h3 className="text-lg font-headline font-bold text-slate-800 mb-1">{step.name}</h3>
                        <p className="text-sm md:text-base font-body text-on-surface-variant leading-relaxed max-w-lg">{step.desc}</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-label font-bold text-slate-600 tracking-widest uppercase border border-slate-200/40 bg-slate-100/50 px-3.5 py-1.5 rounded-full flex-shrink-0">
                      STEP {step.number}
                    </span>
                  </div>
                </ScrollReveal>
              ))}
            </div>

          </div>
        </section>

        {/* 6. FAQ Section */}
        <section className="py-4 max-w-4xl mx-auto w-full">
          <div className="mb-14 text-center">
            <ScrollReveal direction="down">
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest font-label">
                FAQ
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-headline font-bold text-slate-800 mt-2 tracking-tight">
                Frequently Asked Questions
              </h2>
            </ScrollReveal>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <ScrollReveal key={faq.q} delay={index * 0.05}>
                  <div className="bg-white border border-slate-200/30 shadow-sm overflow-hidden rounded-2xl hover:border-slate-300/60 hover:shadow-md transition-all duration-300 hover:-translate-y-0.5">
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="w-full text-left p-7 flex justify-between items-center gap-6 focus:outline-none"
                    >
                      <span className="font-headline font-bold text-sm sm:text-base text-slate-800">
                        {faq.q}
                      </span>
                      <span className="text-primary flex-shrink-0 w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
                        <svg
                          className={`w-4 h-4 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <div className="px-7 pb-7 pt-1 text-sm sm:text-base text-slate-500 border-t border-slate-100/50 leading-relaxed font-body">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

      </main>

    </div>
  );
}
