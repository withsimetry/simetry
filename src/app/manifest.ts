import type { MetadataRoute } from "next";
import { siteName } from "@/data/site";
import { en } from "@/i18n/dictionaries/en";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: siteName,
    description: en.meta.description,
    start_url: "/",
    display: "browser",
    background_color: "#f8f9fb",
    theme_color: "#f8f9fb",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
