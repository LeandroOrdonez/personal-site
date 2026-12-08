import Link from "next/link";
import { publications, site } from "@/data/site";
import { Arrow } from "@/components/Arrow";
import { localePath, type Locale } from "@/lib/i18n";

export default function Publications({ locale = "en" }: { locale?: Locale }) {
  const es = locale === "es";
  return (
    <div className="shell">
      <header className="page-intro">
        <h1 data-intro>{es ? "Investigar es" : "Research is a"}<br />{es ? "conversar." : "conversation."}</h1>
        <p data-intro>{es ? "Mis aportes, como autor y coautor, para que los sistemas de datos sean más rápidos, adaptables y útiles." : "My contributions, as author and co-author, to making data systems faster, more adaptive and more useful."}</p>
        <a className="text-link" href={site.socials[2].href}>{es ? "Mi perfil en Google Scholar" : "Find me on Google Scholar"}<Arrow diagonal /></a>
      </header>
      <section className="doctoral-feature" aria-labelledby="doctoral-heading">
        <div className="doctoral-context">
          <h2 id="doctoral-heading">{es ? "Investigación doctoral" : "Doctoral research"}</h2>
          <p>{es ? "Universidad de Gante" : "Ghent University"} · IDLab</p>
        </div>
        <div className="doctoral-body">
          <h3>{es ? "Consultas interactivas para aplicaciones sensibles a la latencia sobre grandes conjuntos de datos" : "Enabling interactive querying for latency-sensitive applications on big datasets"}</h3>
          <p>{es ? "Mi investigación doctoral explora cómo los sistemas analíticos pueden adaptarse a las consultas que las personas realmente hacen, mediante vistas guiadas por la carga de trabajo, transformaciones dinámicas de datos y procesamiento proactivo para mantener la exploración interactiva de grandes conjuntos de datos multidimensionales." : "My doctoral research explores how analytical systems can adapt to the queries people actually ask—using workload-driven views, dynamic data transformations, and proactive processing to keep large, multidimensional datasets interactive."}</p>
          <div className="doctoral-links">
            <Link className="text-link" href={localePath("/phd", locale)}>{es ? "Explora la investigación" : "Explore the research"}<Arrow /></Link>
            <a className="text-link" href="https://cloud.ilabt.imec.be/index.php/s/83jpXHMdsQ4Cem9" data-no-transition>{es ? "Leer la tesis (PDF en inglés)" : "Read the dissertation (PDF)"}<Arrow diagonal /></a>
          </div>
        </div>
      </section>
      <section className="archive" aria-labelledby="papers-heading">
        <h2 className="papers-heading" id="papers-heading">{es ? "Artículos de revistas y congresos" : "Journal & conference papers"}</h2>
        <div className="publication-list">
          {publications.map((p) => (
            <a className="publication-row" key={p.title} href={p.href}>
              <span className="pub-year">{p.year}</span><h3 lang="en">{p.title}</h3><span className="pub-journal" lang="en">{p.journal}</span><Arrow diagonal />
            </a>
          ))}
        </div>
        <p className="archive-note">
          {es ? "Los títulos se conservan en su idioma de publicación. Los años corresponden a la edición final de la revista o conferencia. Las listas completas de autores y los datos de citación están disponibles en los enlaces a las editoriales." : "Publication years follow the final journal or conference edition. Full author lists and citation details are available at the linked publishers."}
        </p>
      </section>
    </div>
  );
}
