import type { MetadataRoute } from "next";
import { legalPaths } from "@/lib/content/legal";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/ugc", ...Object.values(legalPaths)].map((path) => ({ url: `${SITE_URL}${path}` }));
}
