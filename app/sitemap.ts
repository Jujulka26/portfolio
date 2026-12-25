import type { MetadataRoute } from "next";
import { projects } from "@/lib/content";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/about", ...projects.map((p) => `/projects/${p.id}`)].map((path) => ({ url: `${siteUrl}${path}` }));
}
