import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Home from "@/components/pages/Home";
import About from "@/components/pages/About";
import Ideas from "@/components/pages/Ideas";
import PhD from "@/components/pages/PhD";
import Publications from "@/components/pages/Publications";
import Work from "@/components/pages/Work";
import Archive from "@/components/pages/Archive";
import { pageMetadata, pagePaths, type PagePath } from "@/data/page-metadata";
import { projectsEs } from "@/data/site-es";
import { archiveEs } from "@/data/archive-es";
import { localizedMetadata } from "@/lib/i18n";

export const dynamicParams = false;
export function generateStaticParams() {
  return [
    ...pagePaths,
    ...projectsEs.map((p) => `/work/${p.slug}`),
    ...Object.keys(archiveEs).map((key) => `/${key}`),
  ].map((path) => ({ path: path === "/" ? [] : path.slice(1).split("/") }));
}
export async function generateMetadata({ params }: PageProps<"/es-co/[[...path]]">): Promise<Metadata> {
  const path = `/${(await params).path?.join("/") || ""}`;
  if (pagePaths.includes(path as PagePath)) return pageMetadata(path as PagePath, "es");
  const project = projectsEs.find((p) => path === `/work/${p.slug}`);
  const entry = project || archiveEs[path.slice(1)];
  return entry ? localizedMetadata(path, "es", entry.title, entry.description) : {};
}
export default async function SpanishPage({ params }: PageProps<"/es-co/[[...path]]">) {
  const path = (await params).path?.join("/") || "";
  switch (path) {
    case "": return <Home locale="es" />;
    case "about": return <About locale="es" />;
    case "ideas": return <Ideas locale="es" />;
    case "publications": return <Publications locale="es" />;
    case "phd": return <PhD locale="es" />;
  }
  const project = projectsEs.find((p) => path === `work/${p.slug}`);
  if (project) return <Work slug={project.slug} locale="es" />;
  if (Object.hasOwn(archiveEs, path)) return <Archive path={path} locale="es" />;
  notFound();
}
