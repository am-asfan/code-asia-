import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

/** The original site is one page. Empty until NEXT_PUBLIC_SITE_URL is set, so no wrong URLs are published. */
export default function sitemap(): MetadataRoute.Sitemap {
  return siteUrl ? [{ url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 }] : [];
}
