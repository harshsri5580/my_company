import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "CodeVertex",
    short_name: "CodeVertex",
    description:
      "Premium Software Development Company specializing in ERP, CRM, SaaS, AI Automation, Web Development, Mobile Apps and Enterprise Software.",

    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#020617",
    theme_color: "#06b6d4",
    orientation: "portrait",

    categories: [
      "business",
      "technology",
      "software",
      "productivity",
    ],

    lang: "en",
    dir: "ltr",

    icons: [
      {
        src: "/favicon.ico",
        sizes: "48x48",
        type: "image/x-icon",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}