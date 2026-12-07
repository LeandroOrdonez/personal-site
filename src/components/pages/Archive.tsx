import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { englishArchive } from "@/data/archive-translation";
import { archiveEs } from "@/data/archive-es";
import { localePath, type Locale } from "@/lib/i18n";

export default function Archive({ path, locale = "en" }: { path: string; locale?: Locale }) {
  const es = locale === "es";
  const entry = (es ? archiveEs : englishArchive)[path];
  if (!entry) notFound();
  return (
    <article className="shell reading-page">
      <header className="page-intro">
        <Link className="breadcrumb" href={localePath("/ideas", locale)}><Arrow />{es ? "Volver al cuaderno de notas" : "Back to the scrapbook"}</Link>
        <h1 data-intro>{entry.title}</h1>
      </header>
      <div className="prose archive-prose" dangerouslySetInnerHTML={{ __html: entry.html }} />
      {path.endsWith("my-finance") && <p className="archive-note">{es ? "La ilustración del panel es un fotograma de la demostración original grabada." : "The dashboard illustration is a still frame of the original recorded demo."}</p>}
      <Link className="text-link reading-back" href={localePath("/ideas", locale)}>{es ? "Más notas del cuaderno" : "More from the scrapbook"}<Arrow /></Link>
    </article>
  );
}
