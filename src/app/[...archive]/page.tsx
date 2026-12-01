import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import records from "@/data/archive.json";
import { Arrow } from "@/components/Arrow";

const archive: Record<
  string,
  { title: string; description: string; html: string }
> = records;
export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(archive).map((key) => ({ archive: key.split("/") }));
}
export async function generateMetadata({
  params,
}: PageProps<"/[...archive]">): Promise<Metadata> {
  const { archive: segments } = await params;
  const key = segments.join("/");
  const entry = archive[key];
  const titles: Record<string, string> = {
    "my-finance": "MyFinance: the complete write-up",
    "interactive-querying-kafka-streams":
      "Interactive querying with Kafka Streams",
    "mocking-sensor-data-generator": "Sensor data generator",
    "common-procedures-and-troubleshooting": "Troubleshooting notebook",
    "continuous-aggregation-kafka-streams": "Continuous aggregation in Kafka",
    phd: "Doctoral dissertation",
  };
  return entry
    ? {
        title: titles[segments.at(-1)!] || entry.title,
        description: entry.description,
        alternates: { canonical: `/${key}` },
      }
    : {};
}
export default async function ArchivePage({
  params,
}: PageProps<"/[...archive]">) {
  const { archive: segments } = await params;
  const key = segments.join("/");
  const entry = archive[key];
  if (!entry) notFound();
  const spanish = key.startsWith("es-co");
  return (
    <article className="shell reading-page" lang={spanish ? "es" : "en"}>
      <header className="page-intro">
        <Link className="breadcrumb" href={spanish ? "/es-co" : "/ideas"}>
          <Arrow />
          {spanish ? "Inicio en español" : "Back to the scrapbook"}
        </Link>
        <h1 data-intro>{entry.title}</h1>
      </header>
      {spanish && (
        <nav
          className="archive-language-nav"
          aria-label="Navegación en español"
        >
          <Link href="/es-co/about">Acerca de mí</Link>
          <Link href="/es-co/publications">Publicaciones</Link>
          <Link href="/es-co/phd">Doctorado</Link>
          <Link href="/es-co/ideas">Notas</Link>
          <Link href="/">English</Link>
        </nav>
      )}
      <div
        className="prose archive-prose"
        dangerouslySetInnerHTML={{ __html: entry.html }}
      />
      {key.endsWith("my-finance") && (
        <p className="archive-note">
          The dashboard illustration is a still frame of the original recorded
          demo.
        </p>
      )}
      <Link
        className="text-link reading-back"
        href={spanish ? "/es-co/ideas" : "/ideas"}
      >
        {spanish ? "Más notas" : "More from the scrapbook"}
        <Arrow />
      </Link>
    </article>
  );
}
