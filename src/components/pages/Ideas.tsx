import Link from "next/link";
import { notes } from "@/data/site";
import { notesEs } from "@/data/site-es";
import { Arrow } from "@/components/Arrow";
import { localePath, type Locale } from "@/lib/i18n";

export default function Ideas({ locale = "en" }: { locale?: Locale }) {
  const es = locale === "es";
  return (
    <div className="shell">
      <header className="page-intro">
        <h1 data-intro>{es ? "Un cuaderno" : "A working"}<br />{es ? "de trabajo." : "scrapbook."}</h1>
        <p data-intro>{es ? "Cosas que he construido, problemas que he resuelto y notas que vale la pena guardar para la próxima vez." : "Things I’ve built, problems I’ve untangled, and notes worth keeping for the next time."}</p>
      </header>
      <section className="archive" aria-label={es ? "Artículos y notas" : "Writing and notes"}>
        {(es ? notesEs : notes).map((n) => (
          <Link className="note-row" key={n.title} href={localePath(n.href, locale)}>
            <time>{n.date}</time><div><h2>{n.title}</h2><p>{n.tag}</p></div><Arrow diagonal />
          </Link>
        ))}
      </section>
    </div>
  );
}
