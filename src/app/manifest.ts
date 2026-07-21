import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "Maitrii",
    description:
      "Maitrii Infotech — a Jaipur-based design and full-stack studio building award-worthy digital experiences.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B1428",
    theme_color: "#0B1428",
    icons: [
      {
        src: "/maitrii-infotech-logo.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
