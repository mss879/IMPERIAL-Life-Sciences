import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import ScrollReveal from "../../components/ScrollReveal";
import { blogPosts, blogPostsBySlug } from "../blog-data";

const SITE_URL = "https://imperiallifesciences.com";

// Each display image (/images/<name>.webp) has a matching 1200x630 social
// card at /og/<name>.jpg generated at build-prep time.
const ogCardFor = (image: string) =>
  image.replace("/images/", "/og/").replace(".webp", ".jpg");

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPostsBySlug[slug];

  if (!post) {
    return {
      title: "Article Not Found",
      description: "The requested article could not be found.",
    };
  }

  const url = `${SITE_URL}/blogs/${post.slug}`;
  const publishedTime = new Date(post.date).toISOString();
  const ogCard = ogCardFor(post.image);

  return {
    title: post.title,
    description: post.excerpt,
    keywords: [post.category, "Imperial Life Sciences", "Sri Lanka Pharmaceuticals"],
    alternates: {
      canonical: `/blogs/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url,
      type: "article",
      siteName: "Imperial Life Sciences",
      locale: "en_US",
      publishedTime,
      section: post.category,
      authors: ["Imperial Life Sciences"],
      images: [{ url: ogCard, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [ogCard],
    },
  };
}

export default async function BlogPostDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPostsBySlug[slug];

  if (!post) {
    notFound();
  }

  const url = `${SITE_URL}/blogs/${post.slug}`;
  const publishedTime = new Date(post.date).toISOString();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: `${SITE_URL}${ogCardFor(post.image)}`,
    datePublished: publishedTime,
    dateModified: publishedTime,
    articleSection: post.category,
    inLanguage: "en",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: { "@type": "Organization", name: "Imperial Life Sciences" },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE_URL}/blogs` },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  return (
    <div className="relative w-full overflow-x-clip text-foreground font-body pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Background glowing gradients */}
      <div className="absolute top-[8%] left-[-10%] w-[35%] h-[35%] rounded-full bg-primary-container/10 blur-[140px] pointer-events-none aurora-blob" />
      <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-primary/6 blur-[130px] pointer-events-none aurora-blob-slow" />

      {/* Main Container */}
      <main className="max-w-[1200px] mx-auto px-6 md:px-16 py-12 md:py-16 flex flex-col gap-10">

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="text-xs font-label uppercase tracking-widest text-slate-400 flex items-center gap-2">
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
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover"
                sizes="(max-width: 1200px) 100vw, 1200px"
                priority={true}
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
              <h2 className="text-lg font-headline font-bold text-slate-800 mb-3">Conclusion</h2>
              <p className="font-body text-slate-650 italic">
                {post.conclusion}
              </p>
            </ScrollReveal>
          </div>

          {/* Right Sidebar CTA card */}
          <div className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-28 h-fit">
            <ScrollReveal delay={0.2} direction="left">
              <div className="bento-card-premium bg-slate-900 text-white p-8 flex flex-col justify-between border-0 shadow-lg relative overflow-hidden sheen-card">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(105,246,184,0.1),rgba(0,0,0,0))]" />

                <div className="relative z-10">
                  <span className="text-[9px] font-label font-bold text-primary-container tracking-widest uppercase block mb-4">
                    Partner With Us
                  </span>
                  <h2 className="text-xl font-headline font-bold text-white mb-3 tracking-tight">
                    Secure Sri Lankan Distribution
                  </h2>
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
