import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  images: {
    // Serve modern formats; the optimizer will pick AVIF/WebP per browser.
    formats: ["image/avif", "image/webp"],
    // Cache optimized images aggressively (31 days).
    minimumCacheTTL: 2678400,
  },

  async headers() {
    const securityHeaders = [
      {
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains; preload",
      },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
    ];

    return [
      { source: "/:path*", headers: securityHeaders },
      {
        // Long-lived but revalidatable caching for static image assets. These
        // filenames are NOT content-hashed (heroes are served unoptimized and
        // OG cards are swapped by marketing), so avoid `immutable`: cache for a
        // day, then serve-stale-while-revalidating so in-place updates propagate.
        source: "/:dir(images|og)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
