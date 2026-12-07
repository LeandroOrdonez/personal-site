import Image from "next/image";
import { site } from "@/data/site";
import { siteEs } from "@/data/site-es";
import { Arrow } from "@/components/Arrow";
import type { Locale } from "@/lib/i18n";

export default function About({ locale = "en" }: { locale?: Locale }) {
  const es = locale === "es";
  const content = es ? siteEs : site;
  const [currentBeforeEmployer, currentAfterEmployer] = content.current.split(site.employer);
  return (
    <div className="shell">
      <header className="page-intro">
        <h1 data-intro>{es ? "La curiosidad es" : "Curiosity is"}<br />{es ? "el hilo conductor." : "the common thread."}</h1>
        <p data-intro>{es ? "Investigación, emprendimiento, ingeniería. Distintos entornos, las mismas ganas de entender cómo funcionan las cosas." : "Research, entrepreneurship, engineering. Different settings, the same desire to understand how things work."}</p>
      </header>
      <div className="bio-layout">
        <figure className="bio-block">
          <Image
            className="bio-portrait"
            src={site.portrait}
            width={713}
            height={713}
            sizes="(max-width: 650px) calc(100vw - 44px), (max-width: 1560px) 42vw, 600px"
            alt={es ? "Retrato de Leandro Ordóñez Ante" : "Portrait of Leandro Ordóñez Ante"}
          />
          <figcaption>
            <span>{site.name}</span>
            <strong>{es ? "Preguntar. Construir. Comprender." : "Ask. Build. Understand."}</strong>
            <div className="bio-details">
              <small>{es ? "Colombia → Bélgica" : "Colombia → Belgium"}</small>
              <span>{content.role}</span>
            </div>
          </figcaption>
        </figure>
        <div className="prose">
          <h2>{es ? "Hola, soy Leandro." : "Hello, I’m Leandro."}</h2>
          <p>{content.biography}</p><p>{content.journey}</p>
          <h2>{es ? "De la investigación a la práctica" : "From research to practice"}</h2>
          <p>{currentBeforeEmployer}<a href={site.employerUrl}>{site.employer}</a>{currentAfterEmployer}</p>
          <p>
            {es ? "Como cofundador de " : "As co-founder of "}<a href="https://thebitbang.company">BitBang Company</a>
            {es ? ", ayudé a organizaciones de Suramérica y Centroamérica a trabajar con grandes volúmenes de datos y analítica. Mi doctorado en el " : ", I helped organizations across South and Central America work with big data and analytics. My PhD at "}
            <a href="https://idlab.technology/">{es ? "IDLab de UGent" : "UGent’s IDLab"}</a>
            {es ? " se centró en consultas interactivas para aplicaciones sensibles a la latencia sobre grandes conjuntos de datos." : " focused on interactive querying for latency-sensitive applications on large datasets."}
          </p>
          <h2>{es ? "Herramientas de trabajo" : "The working toolkit"}</h2>
          <p>{es ? "Combino el rigor académico con la ingeniería práctica, desde modelar un problema hasta construir los sistemas que lo resuelven." : "I combine academic rigor with hands-on engineering, from modeling a problem to building the systems around it."}</p>
          <ul className="skill-list">
            {["Python", "Spark", "Kafka", "Kubernetes", "scikit-learn", "JavaScript", "Java", "SQL & NoSQL"].map((s) => <li className="chip" key={s}>{s}</li>)}
          </ul>
          <h2>{es ? "¿Intercambiamos ideas?" : "Compare notes?"}</h2>
          <p>{es ? "Me interesan las conversaciones sobre infraestructura de datos, aprendizaje automático aplicado y desarrollo de software útil." : "I’m always interested in thoughtful conversations about data infrastructure, applied machine learning and building useful software."}</p>
          <a className="text-link" href={`mailto:${site.email}`}>{es ? "Escríbeme" : "Email me"}<Arrow diagonal /></a>
        </div>
      </div>
    </div>
  );
}
