import type { MetadataRoute } from "next";
import { projects, site } from "@/data/site";
import archive from "@/data/archive.json";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/about",
    "/ideas",
    "/publications",
    "/phd",
    ...projects.map((p) => `/work/${p.slug}`),
    ...Object.keys(archive).map((key) => `/${key}`),
  ].map((path) => ({ url: site.url + path }));
}
