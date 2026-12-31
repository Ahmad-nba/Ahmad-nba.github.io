import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/about", "/academia", "/work", "/thinking", "/leadership", "/community", "/beyond-work", "/contact"];
  return [...paths, ...projects.map((p) => `/work/${p.slug}`)].map((p) => ({ url: `${site.url}${p}/` }));
}
