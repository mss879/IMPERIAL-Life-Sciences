"use client";

import { useState } from "react";
import ScrollReveal from "../components/ScrollReveal";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    org: "",
    subject: "distribution",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", org: "", subject: "distribution", message: "" });
    }, 4000);
  };

  return (
    <div className="relative w-full bg-background text-foreground font-body pb-24">
      
      {/* Background glowing gradients */}
      <div className="absolute top-[10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-container/6 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[45%] h-[45%] rounded-full bg-primary/4 blur-[130px] pointer-events-none" />

      {/* Main Container */}
      <main className="max-w-[1600px] mx-auto px-6 md:px-16 py-12 md:py-24 flex flex-col gap-24 md:gap-32">
        
        {/* Header Banner */}
        <section className="pt-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <ScrollReveal direction="down">
                <span className="text-[10px] font-label font-bold text-primary uppercase tracking-widest bg-slate-100 px-4 py-2 rounded-full border border-slate-200/50">
                  Get In Touch
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-headline font-bold text-slate-800 mt-6 tracking-tight leading-[1.05]">
                  Contact Imperial Life Sciences
                </h1>
              </ScrollReveal>
            </div>
            <div className="lg:col-span-7">
              <ScrollReveal direction="left" delay={0.15}>
                <p className="text-on-surface-variant text-lg sm:text-xl leading-relaxed font-body">
                  We look forward to developing synergistic healthcare distribution relationships based on trust, compliance, and mutual transparency.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Contact Content Grid */}
        <section className="py-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Info Column - 5 Cols */}
            <div className="lg:col-span-5 flex flex-col gap-8 justify-between">
              
              <ScrollReveal direction="right" className="flex-1 flex">
                <div className="bento-card-premium bg-surface-lowest p-10 flex-1 flex flex-col justify-between border border-slate-200/10 shadow-sm">
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 tracking-widest uppercase block mb-6">
                      HEAD OFFICE
                    </span>
                    <h2 className="text-2xl font-headline font-bold text-slate-800 mb-6 tracking-tight">
                      Colombo Headquarters
                    </h2>
                    <p className="text-sm sm:text-base font-body text-on-surface-variant leading-relaxed mb-8">
                      Our main office in Colombo coordinates NMRA regulatory filings, clearance logistics, warehousing operations, and island-wide distribution channels.
                    </p>

                    <div className="flex flex-col gap-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-emerald-50 text-primary flex items-center justify-center font-bold text-sm shrink-0 border border-emerald-100/20">
                          ✉
                        </div>
                        <div>
                          <h3 className="text-[9px] font-label font-bold text-slate-500 uppercase tracking-widest mb-0.5">Email</h3>
                          <a
                            href="mailto:info@imperiallifesciences.com"
                            className="text-primary hover:text-primary-dim font-bold text-xs sm:text-sm"
                          >
                            info@imperiallifesciences.com
                          </a>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-emerald-50 text-primary flex items-center justify-center font-bold text-sm shrink-0 border border-emerald-100/20">
                          📍
                        </div>
                        <div>
                          <h3 className="text-[9px] font-label font-bold text-slate-500 uppercase tracking-widest mb-0.5">Location</h3>
                          <p className="text-slate-700 font-bold text-xs sm:text-sm">
                            Colombo, Sri Lanka
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-600 font-label font-bold tracking-widest uppercase mt-8">
                    Active provincial channels
                  </div>
                </div>
              </ScrollReveal>

              {/* Styled Mockup Map Container */}
              <ScrollReveal direction="right" delay={0.1}>
                <div className="relative w-full h-[200px] rounded-[32px] border border-slate-200/10 bg-surface-lowest shadow-sm overflow-hidden flex items-center justify-center text-center p-6">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-40" />
                  <div className="relative z-10 flex flex-col items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold animate-bounce border border-primary/20">
                      📍
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-800 block">Colombo, Sri Lanka</span>
                      <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase block mt-1">Head Office Coordinates</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Form Column - 7 Cols */}
            <div className="lg:col-span-7 flex">
              <ScrollReveal className="w-full flex">
                <div className="bento-card-premium bg-surface-lowest p-10 flex-1 flex flex-col justify-between border border-slate-200/10 shadow-sm">
                  <div>
                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest block mb-4 font-label">
                      INQUIRIES
                    </span>
                    <h2 className="text-2xl font-headline font-bold text-slate-800 tracking-tight mb-8">
                      Send a Message
                    </h2>
                    
                    {submitted ? (
                      <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200/10 text-center flex flex-col items-center gap-4 my-12">
                        <span className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg border border-primary-container/20">
                          ✓
                        </span>
                        <div>
                          <h4 className="font-headline font-bold text-slate-800 text-base">Inquiry Submitted</h4>
                          <p className="text-xs sm:text-sm text-on-surface-variant mt-2 max-w-xs mx-auto font-body">
                            Our pharmaceutical representation team will review your message and contact you shortly.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                          <div className="flex flex-col gap-2">
                            <label htmlFor="name" className="text-[9px] font-label font-bold text-slate-500 uppercase tracking-widest">
                              Full Name
                            </label>
                            <input
                              type="text"
                              id="name"
                              required
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              className="px-5 py-3 rounded-xl border border-slate-200/60 focus:border-primary outline-none text-sm transition-all bg-slate-50/50 focus:bg-white font-body"
                            />
                          </div>

                          <div className="flex flex-col gap-2">
                            <label htmlFor="org" className="text-[9px] font-label font-bold text-slate-400 uppercase tracking-widest">
                              Organization
                            </label>
                            <input
                              type="text"
                              id="org"
                              required
                              value={formData.org}
                              onChange={(e) => setFormData({ ...formData, org: e.target.value })}
                              className="px-5 py-3 rounded-xl border border-slate-200/60 focus:border-primary outline-none text-sm transition-all bg-slate-50/50 focus:bg-white font-body"
                            />
                          </div>
                        </div>

                        <div className="flex flex-col gap-2">
                          <label htmlFor="email" className="text-[9px] font-label font-bold text-slate-500 uppercase tracking-widest">
                            Email Address
                          </label>
                          <input
                            type="email"
                            id="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="px-5 py-3 rounded-xl border border-slate-200/60 focus:border-primary outline-none text-sm transition-all bg-slate-50/50 focus:bg-white font-body"
                          />
                        </div>

                        <div className="flex flex-col gap-2">
                          <label htmlFor="subject" className="text-[9px] font-label font-bold text-slate-500 uppercase tracking-widest">
                            Inquiry Type
                          </label>
                          <select
                            id="subject"
                            value={formData.subject}
                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                            className="px-5 py-3 rounded-xl border border-slate-200/60 focus:border-primary outline-none text-sm transition-all bg-slate-50/50 focus:bg-white font-body animate-none"
                          >
                            <option value="distribution">Importation &amp; Distribution Partnership</option>
                            <option value="registration">NMRA Pharmaceutical Registration</option>
                            <option value="generics">Generics Portfolio Request</option>
                            <option value="niche">Niche Specialty Formulations</option>
                            <option value="general">General Inquiries</option>
                          </select>
                        </div>

                        <div className="flex flex-col gap-2">
                          <label htmlFor="message" className="text-[9px] font-label font-bold text-slate-500 uppercase tracking-widest">
                            Message
                          </label>
                          <textarea
                            id="message"
                            required
                            rows={5}
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="px-5 py-3 rounded-xl border border-slate-200/60 focus:border-primary outline-none text-sm transition-all bg-slate-50/50 focus:bg-white resize-none font-body"
                          />
                        </div>

                        <div className="pt-2">
                          <button
                            type="submit"
                            className="bg-primary hover:bg-primary-dim text-white font-label font-bold text-[10px] tracking-widest uppercase px-8 py-4 rounded-full hover:scale-103 hover:shadow-md transition-all duration-350"
                          >
                            Submit Inquiry
                          </button>
                        </div>

                      </form>
                    )}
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
