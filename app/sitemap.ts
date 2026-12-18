import type { MetadataRoute } from "next";
import { SITE_URL } from "@/libs/site";

/** Only the public pages. "/" redirects to sign-in, so it is left out. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/sign-in` },
    { url: `${SITE_URL}/sign-up` },
    { url: `${SITE_URL}/privacy` },
  ];
}
