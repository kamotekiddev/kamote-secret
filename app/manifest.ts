import type { MetadataRoute } from "next";
import { GRAPHITE_GROUND, SITE_DESCRIPTION, SITE_NAME } from "@/libs/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_NAME,
    short_name: "SecuKey",
    description: SITE_DESCRIPTION,
    start_url: "/vaults",
    display: "standalone",
    background_color: GRAPHITE_GROUND,
    theme_color: GRAPHITE_GROUND,
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
