"use client";

import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-200/45 bg-surface-lowest mt-24 relative z-10 text-slate-600">
      <div className="max-w-[1600px] mx-auto flex flex-col gap-16 px-6 md:px-16 pt-24 pb-16">

        {/* Top Section: Multi-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Column 1: Brand Info (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <Link href="/" className="flex items-center w-fit shrink-0">
              <Image
                src="/logo.webp"
                alt="Imperial Life Sciences Logo"
                width={146}
                height={50}
                className="h-10 w-auto object-contain shrink-0"
              />
            </Link>
            
            <p className="text-base font-body text-slate-500 max-w-sm leading-relaxed">
              Elevating healthcare standards through precision distribution, absolute compliance, and reliable supply chain solutions.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 mt-2">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-9 h-9 rounded-full border border-slate-200 hover:border-primary hover:text-primary flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 text-slate-400 bg-white shadow-sm"
                aria-label="LinkedIn"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-9 h-9 rounded-full border border-slate-200 hover:border-primary hover:text-primary flex items-center justify-center transition-all duration-300 hover:-translate-y-0.5 text-slate-400 bg-white shadow-sm"
                aria-label="Twitter"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>
          
          {/* Column 2: Explore Links (2 cols) */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest font-label">
              Explore Solutions
            </h3>
            <ul className="flex flex-col gap-3 text-sm font-medium font-body text-slate-500">
              <li>
                <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors flex items-center gap-1 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-primary transition-colors flex items-center gap-1 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
                  Products &amp; Services
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-primary transition-colors flex items-center gap-1 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
                  Insights &amp; Blogs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors flex items-center gap-1 group">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-all duration-300"></span>
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Column 3: Capabilities (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest font-label">
              Core Capabilities
            </h3>
            <ul className="flex flex-col gap-3.5 text-sm text-slate-500 font-body">
              <li className="flex flex-col">
                <span className="font-semibold text-slate-700">NMRA Registration</span>
                <span className="text-xs text-slate-400 mt-0.5">Professional registration &amp; dossier submissions</span>
              </li>
              <li className="flex flex-col">
                <span className="font-semibold text-slate-700">GDP Cold Chain Storage</span>
                <span className="text-xs text-slate-400 mt-0.5">Continuous temperature monitored warehousing</span>
              </li>
              <li className="flex flex-col">
                <span className="font-semibold text-slate-700">Island-wide Distribution</span>
                <span className="text-xs text-slate-400 mt-0.5">Direct channels to 9 provinces</span>
              </li>
            </ul>
          </div>
          
          {/* Column 4: Contact & Coordinates (3 cols) */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-widest font-label">
              Headquarters
            </h3>
            <div className="flex flex-col gap-3.5 text-sm text-slate-500 font-body">
              <div className="flex gap-3">
                <span className="text-lg">📍</span>
                <span>Colombo, Sri Lanka</span>
              </div>
              <div className="flex gap-3">
                <span className="text-lg">✉</span>
                <a href="mailto:info@imperiallifesciences.com" className="text-primary hover:underline font-semibold">
                  info@imperiallifesciences.com
                </a>
              </div>
              
              <div className="flex items-center gap-2 mt-2 bg-slate-100/60 w-max px-3.5 py-1.5 rounded-full border border-slate-200/30">
                <span className="w-2 h-2 rounded-full bg-primary pulse-mint-indicator"></span>
                <span className="text-[9px] font-label font-bold text-slate-600 uppercase tracking-widest">
                  Active Island-Wide
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Black bottom bar: copyright, ARC AI dofollow backlink & legal.
          Sits directly on black — the ARC AI logo needs no separate container. */}
      <div className="bg-black px-6 md:px-16 py-8">
        <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row justify-between items-center gap-6 text-xs text-slate-400 font-body">
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <p>© {new Date().getFullYear()} Imperial Life Sciences. All rights reserved.</p>
            <span className="hidden md:inline text-neutral-700">|</span>
            <p className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-slate-400">Built &amp; Designed by</span>
              {/* Dofollow, site-wide backlink to ARC AI (arcai.agency). Keyword-rich
                  alt doubles as the anchor text for an image link; no rel="nofollow". */}
              <a
                href="https://www.arcai.agency"
                target="_blank"
                rel="noopener"
                title="ARC AI — AI Automation &amp; Premium Web Design Agency"
                className="group inline-flex items-center gap-2 font-semibold text-white hover:text-primary-container transition-colors duration-300"
              >
                <Image
                  src="/arclogo.webp"
                  alt="ARC AI — AI Automation &amp; Premium Web Design Agency"
                  width={350}
                  height={180}
                  className="h-6 w-auto opacity-95 group-hover:opacity-100 transition-opacity"
                  priority={false}
                />
                <span className="sr-only">
                  ARC AI — AI automation and premium web design agency
                </span>
              </a>
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
