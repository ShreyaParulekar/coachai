import type { MetadataRoute } from "next";
import { mainNav, siteConfig } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...mainNav.map((n) => n.href)].map((path) => ({
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
  }));
}
