import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Imperial Life Sciences",
    short_name: "Imperial",
    description:
      "GDP-compliant pharmaceutical importer and distributor in Sri Lanka.",
    start_url: "/",
    display: "standalone",
    background_color: "#edf6ef",
    theme_color: "#006947",
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
