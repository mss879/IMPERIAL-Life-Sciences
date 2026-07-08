// Single source of truth for site-wide SEO/metadata constants.
// Keeps canonical URLs, Open Graph images and schema @ids consistent across
// every route and prevents drift.

export const SITE_URL = "https://imperiallifesciences.com";
export const SITE_NAME = "Imperial Life Sciences";
export const CONTACT_EMAIL = "info@imperiallifesciences.com";

// Default 1200x630 Open Graph card (JPEG for maximum social-scraper support).
// Because Next.js metadata merges shallowly (a child `openGraph` REPLACES the
// parent's), every page that defines its own `openGraph` must include images —
// import and spread `ogImages` to stay consistent.
export const ogImages = [
  {
    url: "/og/og-default.jpg",
    width: 1200,
    height: 630,
    alt: "Imperial Life Sciences — GDP-compliant pharmaceutical distribution in Sri Lanka",
  },
];

// Shared Open Graph base. Because Next.js shallow-merges `openGraph` (a child's
// object REPLACES the parent's), spread this into every page's `openGraph` so
// og:site_name, og:locale and the default image are never dropped on subpages.
export const baseOpenGraph = {
  siteName: SITE_NAME,
  locale: "en_US",
  images: ogImages,
};
