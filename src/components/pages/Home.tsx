import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { DataField } from "@/components/DataField";
import { Artwork } from "@/components/Artwork";
import { projects, publications, site, notes } from "@/data/site";
import { projectsEs, siteEs, notesEs } from "@/data/site-es";
import { localePath, type Locale } from "@/lib/i18n";

export default function Home({ locale = "en" }: { locale?: Locale }) {
  const es = locale === "es";
  const content = es ? siteEs : site;
  const work = es ? projectsEs : projects;
  const writing = es ? notesEs : notes;
  const path = (href: string) => localePath(href, locale);
  return (
    <>
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-heading">
          <div className="hero-role" data-intro><span className="status-dot" />{content.role}</div>
          <h1 id="hero-title" data-intro>{es ? "Haciendo que" : "Making data"}<br />{es ? "los datos cobren sentido" : "make sense"}<span className="period">.</span></h1>
          <p className="hero-intro" data-intro>{content.intro}</p>
          <Link href="#work" className="text-link hero-link" data-intro>{es ? "Descubre mis proyectos" : "Discover my work"} <Arrow /></Link>
        </div>
        <DataField locale={locale} />
        <div className="hero-bottom">
          <span>{es ? "En" : "Based in"} {content.location}</span>
          <span>{es ? "Doctor en Ingeniería Informática" : "PhD in Computer Science Engineering"}</span>
          <Link href="#work" aria-label={es ? "Sigue explorando: ir a los proyectos destacados" : "Keep exploring: scroll to selected work"} className="scroll-link">
            <span>{es ? "Sigue explorando" : "Keep exploring"}</span>
            <svg width="18" height="22" viewBox="0 0 18 22" fill="none" aria-hidden="true"><path d="M9 2v17m-6-6 6 6 6-6" stroke="currentColor" strokeWidth="1.3" /></svg>
          </Link>
        </div>
      </section>
      <section className="work-section shell" id="work" aria-labelledby="work-heading">
        <div className="section-heading">
          <h2 id="work-heading">{es ? "Ideas en práctica." : "Ideas, put to work."}</h2>
          <p>{es ? "Investigar para preguntar mejor." : "Research that asks better questions."}<br />{es ? "Crear software para aprovechar las respuestas." : "Software that makes the answers useful."}</p>
        </div>
        <div className="project-grid">
          {work.map((p) => (
            <article className={`project project-${p.artwork}`} key={p.slug}>
              <Link href={path(`/work/${p.slug}`)} className="project-link">
                <Artwork kind={p.artwork} locale={locale} />
                <div className="project-title"><h3>{p.title}</h3><Arrow diagonal /></div>
                <p>{p.summary}</p>
                <div className="project-meta"><span>{p.category}</span><span>{p.year}</span></div>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section className="research-section shell" aria-labelledby="research-title">
        <div className="section-heading">
          <div>
            <h2 id="research-title">{es ? "Investigación compartida." : "Research, shared."}</h2>
            <p className="heading-description">{es ? "Aportes a una conversación más amplia." : "A few contributions to a bigger conversation."}</p>
          </div>
          <Link href={path("/publications")} className="text-link">{es ? "Todas las publicaciones" : "All publications"} <Arrow /></Link>
        </div>
        <div className="publication-list">
          {publications.slice(0, 3).map((p) => (
            <a className="publication-row" href={p.href} key={p.title}>
              <span className="pub-year">{p.year}</span><h3 lang="en">{p.title}</h3><span className="pub-journal" lang="en">{p.journal}</span><Arrow diagonal />
            </a>
          ))}
        </div>
        <Link href={path("/phd")} className="thesis-link">
          <span className="thesis-icon" aria-hidden="true">PhD</span>
          <span><strong>{es ? "¿Quieres profundizar?" : "Want to go deeper?"}</strong><br />{es ? "Lee mi investigación doctoral sobre consultas de baja latencia." : "Read my doctoral research on low-latency querying."}</span><Arrow diagonal />
        </Link>
      </section>
      <section className="about-section">
        <div className="shell about-grid">
          <div>
            <div className="about-mark" aria-hidden="true">↳</div>
            <h2>{es ? "Mente de investigador." : "A researcher’s mind."}<br />{es ? "Manos de ingeniero." : "An engineer’s hands."}</h2>
            <span className="about-location">{es ? "Colombia → Bélgica" : "Colombia → Belgium"}</span>
          </div>
          <div className="about-copy">
            <p>{content.biography}</p><p>{content.current}</p>
            <Link href={path("/about")} className="text-link">{es ? "Un poco más sobre mí" : "A little more about me"} <Arrow /></Link>
            <div className="toolkit">
              <span>{es ? "Mis herramientas" : "In my toolkit"}</span>
              <p>Python / Spark / Kafka / Kubernetes<br />{es ? "Aprendizaje automático / Sistemas distribuidos" : "Machine learning / Distributed systems"}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="notes-section shell">
        <div className="section-heading">
          <h2>{es ? "Del cuaderno de notas." : "From the scrapbook."}</h2>
          <Link href={path("/ideas")} className="text-link">{es ? "Todas las notas" : "All notes"} <Arrow /></Link>
        </div>
        <Link className="note-feature" href={path(writing[0].href)}>
          <div><span className="note-date">{writing[0].date}</span><h3>{es ? "¿Qué pasa cuando un ingeniero de datos se cansa de las hojas de cálculo?" : "What happens when a data engineer gets tired of spreadsheets?"}</h3></div>
          <div>
            <p>{es ? "Un panel de finanzas personales, algo de aprendizaje automático y una forma más disciplinada de construir con IA." : "A personal finance dashboard, a little machine learning, and a more disciplined way of building with AI."}</p>
            <span className="text-link">{es ? "La historia de MyFinance" : "The MyFinance story"} <Arrow diagonal /></span>
          </div>
        </Link>
      </section>
    </>
  );
}
