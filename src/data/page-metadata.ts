import { site } from "./site";
import { siteEs } from "./site-es";
import { localizedMetadata, type Locale } from "@/lib/i18n";

const pages = {
  "/": {
    en: [`${site.name} | ${site.role}`, site.description],
    es: [`${site.name} | ${site.role}`, siteEs.description],
  },
  "/about": {
    en: ["About", "Meet Leandro Ordóñez Ante, Full Stack Data Scientist at Realo (Immoweb) in Gent, Belgium, building pipelines for Belgian real estate listing data."],
    es: ["Sobre mí", "Conoce a Leandro Ordóñez Ante, Full Stack Data Scientist en Realo (Immoweb), Gent, Bélgica. Investigación, ingeniería y datos del mercado inmobiliario belga."],
  },
  "/ideas": {
    en: ["Scrapbook", "Notes from Leandro Ordóñez Ante on data engineering, Kafka Streams, self-hosted software and the practical lessons of building with AI."],
    es: ["Cuaderno de notas", "Notas de Leandro Ordóñez Ante sobre ingeniería de datos, Kafka Streams, software autoalojado y lecciones prácticas del desarrollo con IA."],
  },
  "/publications": {
    en: ["Publications", "Research by Leandro Ordóñez Ante on interactive querying, distributed data, immersive video and semantic web technologies, from 2012 to 2022."],
    es: ["Publicaciones", "Investigación de Leandro Ordóñez Ante sobre consultas interactivas, datos distribuidos, video inmersivo y tecnologías de la web semántica, de 2012 a 2022."],
  },
  "/phd": {
    en: ["Doctoral research", "Leandro Ordóñez Ante’s doctoral research at Ghent University: enabling interactive querying for latency-sensitive applications on big datasets."],
    es: ["Investigación doctoral", "Investigación doctoral de Leandro Ordóñez Ante en la Universidad de Gante: consultas interactivas para aplicaciones sensibles a la latencia sobre grandes conjuntos de datos."],
  },
} as const;

export type PagePath = keyof typeof pages;
export const pagePaths = Object.keys(pages) as PagePath[];
export function pageMetadata(path: PagePath, locale: Locale) {
  const [title, description] = pages[path][locale];
  const metadata = localizedMetadata(path, locale, title, description);
  return path === "/" ? { ...metadata, title: { absolute: title } } : metadata;
}
