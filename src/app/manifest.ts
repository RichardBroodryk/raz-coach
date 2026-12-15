import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "RAZ Coach — rugby sessions, sorted",
    short_name: "RAZ Coach",
    description: "Build rugby training sessions in seconds and run them from your phone.",
    start_url: "/build/",
    display: "standalone",
    background_color: "#030f40",
    theme_color: "#030f40",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
