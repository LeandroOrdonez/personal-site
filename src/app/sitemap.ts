import type { MetadataRoute } from "next";
import { projects, site } from "@/data/site";
import { pagePaths } from "@/data/page-metadata";
import { englishArchive } from "@/data/archive-translation";
import { localePath } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...pagePaths,
    ...projects.map((p) => `/work/${p.slug}`),
    ...Object.keys(englishArchive).map((key) => `/${key}`),
  ];
  return paths.flatMap((path) => (["en", "es"] as const).map((locale) => ({
    url: site.url + localePath(path, locale),
    alternates: { languages: { en: site.url + path, "es-CO": site.url + localePath(path, "es") } },
  })));
}
