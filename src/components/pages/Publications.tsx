import { publications, site } from "@/data/site";
import { Arrow } from "@/components/Arrow";
import type { Locale } from "@/lib/i18n";

export default function Publications({ locale = "en" }: { locale?: Locale }) {
  const es = locale === "es";
  return (
    <div className="shell">
      <header className="page-intro">
        <h1 data-intro>{es ? "Investigar es" : "Research is a"}<br />{es ? "conversar." : "conversation."}</h1>
        <p data-intro>{es ? "Mis aportes, como autor y coautor, para que los sistemas de datos sean más rápidos, adaptables y útiles." : "My contributions, as author and co-author, to making data systems faster, more adaptive and more useful."}</p>
        <a className="text-link" href={site.socials[2].href}>{es ? "Mi perfil en Google Scholar" : "Find me on Google Scholar"}<Arrow diagonal /></a>
      </header>
      <section className="archive" aria-label={es ? "Publicaciones" : "Publications"}>
        <div className="publication-list">
          {publications.map((p) => (
            <a className="publication-row" key={p.title} href={p.href}>
              <span className="pub-year">{p.year}</span><h2 lang="en">{p.title}</h2><span className="pub-journal" lang="en">{p.journal}</span><Arrow diagonal />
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
