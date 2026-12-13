import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/site";
import { projectsEs } from "@/data/site-es";
import { Arrow } from "@/components/Arrow";
import { Artwork } from "@/components/Artwork";
import { localePath, type Locale } from "@/lib/i18n";

export default function Work({ slug, locale = "en" }: { slug: string; locale?: Locale }) {
  const es = locale === "es";
  const work = es ? projectsEs : projects;
  const index = work.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const p = work[index];
  const next = work[(index + 1) % work.length];
  const demo = p.slug === "plotlines" ? {
    src: "/plotlines-launch.mp4",
    poster: "/plotlines-launch-poster.webp",
    width: 1080,
    label: es ? "Demostración de Plotlines: de texto a arte geométrico" : "Plotlines demo: text to geometric artwork",
    caption: es ? "Plotlines en acción. Demostración del producto · 50 segundos · Con audio." : "Plotlines in action. Product demo · 50 seconds · With audio.",
  } : p.slug === "myfinance" ? {
    src: "/myfinance-launch-desktop.mp4",
    poster: "/myfinance-launch-poster.webp",
    width: 1920,
    label: es ? "Demostración de MyFinance" : "MyFinance demo",
    caption: es ? "De transacciones dispersas a una visión clara de tu dinero. Así funciona MyFinance." : "From scattered transactions to a clearer picture of your money. This is MyFinance.",
  } : null;
  return (
    <article className="shell">
      <header className="page-intro">
        <Link href={localePath("/#work", locale)} className="breadcrumb"><Arrow />{es ? "Volver a los proyectos" : "Back to work"}</Link>
        <h1 data-intro>{p.title}</h1><p data-intro>{p.summary}</p>
        <div className="article-meta">{p.stack.map((s) => <span key={s} className="chip">{s}</span>)}</div>
      </header>
      <div className="work-cover"><Artwork kind={p.artwork} locale={locale} /></div>
      <div className="work-body">
        <aside className="work-aside">
          <p>{p.category}<br />{p.year}<br />{es ? "Ilustración conceptual del proyecto" : "Conceptual project artwork"}</p>
          <a className="text-link" href={p.link}>{p.linkLabel}<Arrow diagonal /></a>
        </aside>
        <div className="prose">
          {p.sections.map((s) => <section key={s.title}><h2>{s.title}</h2><p>{s.text}</p></section>)}
          {"writeup" in p && p.writeup && <p><Link className="text-link" href={localePath(p.writeup.href, locale)}>{p.writeup.label}<Arrow /></Link></p>}
          {demo && (
            <figure className="work-demo">
              <video
                width={demo.width}
                height={1080}
                style={{ aspectRatio: `${demo.width} / 1080` }}
                controls
                playsInline
                preload="none"
                poster={demo.poster}
                aria-label={demo.label}
                aria-describedby="work-demo-caption"
              >
                <source src={demo.src} type="video/mp4" />
                <a href={demo.src}>
                  {es ? `Descargar la demostración de ${p.title}` : `Download the ${p.title} demo`}
                </a>
              </video>
              <figcaption id="work-demo-caption">
                {demo.caption}
              </figcaption>
            </figure>
          )}
        </div>
      </div>
      <Link className="next-project" href={localePath(`/work/${next.slug}`, locale)}><span>{es ? "Siguiente proyecto" : "Next project"}</span><strong>{next.title}</strong><Arrow /></Link>
    </article>
  );
}
