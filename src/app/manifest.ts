import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Techno Dorbit — Website Development Company in India",
    short_name: "Techno Dorbit",
    description:
      "IT and digital solutions company across India delivering custom websites, Shopify & WordPress stores, CRM, ERP, mobile apps, SEO, graphic design and digital marketing.",
    start_url: "/",
    display: "standalone",
    background_color: "#030712",
    theme_color: "#06b6d4",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
