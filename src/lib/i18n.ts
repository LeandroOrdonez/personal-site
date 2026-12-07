import type { Metadata } from "next";

export type Locale = "en" | "es";

export function localePath(path: string, locale: Locale) {
  return locale === "es" ? `/es-co${path === "/" ? "" : path.startsWith("/#") ? path.slice(1) : path}` : path;
}

export function pageLocale(path: string): Locale {
  return path === "/es-co" || path.startsWith("/es-co/") ? "es" : "en";
}

export function unlocalizePath(path: string) {
  return pageLocale(path) === "es" ? path.slice(6) || "/" : path;
}

export function localizedMetadata(
  path: string,
  locale: Locale,
  title: string,
  description: string,
): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: localePath(path, locale),
      languages: { en: path, "es-CO": localePath(path, "es") },
    },
    openGraph: {
      type: "website",
      siteName: "Leandro Ordóñez",
      title,
      description,
      url: localePath(path, locale),
      locale: locale === "es" ? "es_CO" : "en_US",
      alternateLocale: locale === "es" ? "en_US" : "es_CO",
      images: [{ url: "/og.png", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}
