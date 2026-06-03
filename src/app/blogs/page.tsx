"use client";

import Link from "next/link";
import ScrollReveal from "../components/ScrollReveal";

export default function Blogs() {
  const blogPosts = [
    {
      title: "Navigating NMRA Guidelines for Pharmaceutical Registration in Sri Lanka",
      date: "May 28, 2026",
      readTime: "6 min read",
      category: "Regulatory Affairs",
      image: "/images/blog_nmra.png",
      slug: "navigating-nmra-guidelines",
      excerpt: "Understanding the National Medicines Regulatory Authority (NMRA) guidelines is essential for successful market entry. We break down the key steps of dossier submission, quality evaluation, and registration clearance.",
    },
    {
      title: "The Importance of GDP-Compliant Cold Chain Storage in Supply Logistics",
      date: "May 15, 2026",
      readTime: "5 min read",
      category: "Supply Chain",
      image: "/images/blog_coldchain.png",
      slug: "importance-of-gdp-compliant-cold-chain",
      excerpt: "Good Distribution Practices (GDP) ensure that imported pharmaceuticals maintain their quality throughout transport and storage. Explore how temperature-controlled warehousing safeguards efficacy from factory to pharmacy.",
    },
    {
      title: "Emerging Niche Pharmaceuticals: Transforming Specialty Therapies in Colombo",
      date: "April 30, 2026",
      readTime: "8 min read",
      category: "Pharmaceutical Trends",
      image: "/images/blog_niche.png",
      slug: "emerging-niche-pharmaceuticals",
      excerpt: "From targeted immunotherapies to specialized diagnostics, niche pharmaceuticals are rising in demand. We outline their growth in the Sri Lankan market and what it means for healthcare accessibility.",
    },
    {
      title: "Optimizing Port Clearance for Life-Saving Therapeutics",
      date: "April 18, 2026",
      readTime: "7 min read",
      category: "Import Logistics",
      image: "/images/blog_port.png",
      slug: "optimizing-port-clearance",
      excerpt: "Navigating airport and seaport customs clearance processes efficiently is critical for cold-chain pharmaceutical imports. Learn how fast-track channels prevent delays for temperature-sensitive shipments.",
    },
    {
      title: "Modern Quality Assurance in Pharmaceutical Supply Chains",
      date: "April 05, 2026",
      readTime: "6 min read",
      category: "Quality Control",
      image: "/images/blog_qa.png",
      slug: "modern-quality-assurance",
      excerpt: "Quality control is a continuous journey. Explore the strict protocols governing batch verification, warehouse climate logs, and supplier audits to maintain absolute efficacy.",
    },
  ];

  return (
    <div className="relative w-full bg-background text-foreground font-body pb-24">
      
      {/* Background glowing gradients */}
      <div className="absolute top-[10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary-container/6 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[45%] h-[45%] rounded-full bg-primary/4 blur-[130px] pointer-events-none" />

      {/* Main Container */}
      <main className="max-w-[1600px] mx-auto px-6 md:px-16 py-12 md:py-24 flex flex-col gap-16 md:gap-24">
        
        {/* Header Banner */}
        <section className="pt-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <ScrollReveal direction="down">
                <span className="text-[10px] font-label font-bold text-primary uppercase tracking-widest bg-slate-100 px-4 py-2 rounded-full border border-slate-200/50">
                  Latest Insights
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-headline font-bold text-slate-800 mt-6 tracking-tight leading-[1.05]">
                  Healthcare Insights &amp; Blogs
                </h1>
              </ScrollReveal>
            </div>
            <div className="lg:col-span-7">
              <ScrollReveal direction="left" delay={0.15}>
                <p className="text-on-surface-variant text-lg sm:text-xl leading-relaxed font-body">
                  Stay updated with our latest notes on Sri Lankan pharmaceutical regulations, NMRA approval timelines, supply chain compliance, and niche medical therapies.
                </p>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Blog Listing Grid */}
        <section className="py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <ScrollReveal key={post.title} delay={index * 0.08} className="flex">
                <Link href={`/blogs/${post.slug}`} className="w-full flex">
                  <article className="bento-card-premium w-full p-10 flex flex-col justify-between border border-slate-200/10 shadow-sm hover:border-slate-300/40 group cursor-pointer bg-white">
                    <div>
                      {/* Image header flush with top corners */}
                      <div className="relative aspect-[16/10] -mx-10 -mt-10 mb-8 overflow-hidden rounded-t-[2rem] border-b border-slate-100 bg-slate-50">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                        />
                      </div>

                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 rounded-full bg-slate-50 text-primary text-[8px] font-label font-bold tracking-widest uppercase border border-slate-100">
                          {post.category}
                        </span>
                        <span className="text-[10px] text-slate-400 font-medium font-body">
                          {post.date}
                        </span>
                      </div>

                      <h2 className="text-lg font-headline font-bold text-slate-800 mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2 leading-tight">
                        {post.title}
                      </h2>
                      
                      <p className="text-on-surface-variant text-sm sm:text-base leading-relaxed mb-6 line-clamp-3 font-body">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="border-t border-slate-100 pt-6 mt-6 flex justify-between items-center text-xs font-label">
                      <span className="text-slate-400 font-bold text-[9px] tracking-wider">{post.readTime}</span>
                      <span className="font-bold text-[9px] tracking-widest uppercase text-primary group-hover:text-primary-dim flex items-center gap-1.5 transition-colors duration-300">
                        Read Article
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </article>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </section>

      </main>
      
    </div>
  );
}
