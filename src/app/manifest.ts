import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/seo/site";

/** web app manifest: name and the Prometheus-flame icons for Android home screens and search results */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} · Chile`,
    short_name: SITE_NAME,
    start_url: "/",
    display: "standalone",
    background_color: "#fafbf9",
    theme_color: "#234f43",
    icons: [
      { src: "/icon.svg", type: "image/svg+xml", sizes: "any" },
      { src: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { src: "/icon-512.png", type: "image/png", sizes: "512x512" },
      { src: "/icon-maskable.png", type: "image/png", sizes: "512x512", purpose: "maskable" },
    ],
  };
}
