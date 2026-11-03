import type { MetadataRoute } from "next";
import { absoluteUrl, mainNav } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...mainNav.map((n) => n.href)].map((path) => ({ url: absoluteUrl(path) }));
}
