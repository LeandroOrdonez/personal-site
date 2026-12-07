import { Arrow } from "@/components/Arrow";
import type { Locale } from "@/lib/i18n";

export default function PhD({ locale = "en" }: { locale?: Locale }) {
  const es = locale === "es";
  const title = es ? "Consultas interactivas para aplicaciones sensibles a la latencia sobre grandes conjuntos de datos" : "Enabling interactive querying for latency-sensitive applications on big datasets";
  const sections = es ? [
    { title: "La distancia entre los datos y la comprensión", text: "Más datos no significan automáticamente mejores decisiones. A medida que aumenta el volumen y la dimensionalidad de los conjuntos de datos, procesarlos y explorarlos se vuelve más difícil. En aplicaciones sensibles al tiempo, esperar una respuesta puede hacer que esa respuesta sea menos útil." },
    { title: "Integrar la carga de trabajo en el sistema", text: "Mi tesis explora cómo la información sobre el uso real de los datos puede retroalimentar los sistemas analíticos. Las vistas guiadas por la carga de trabajo y las transformaciones dinámicas permiten adaptar el procesamiento a las consultas que las personas realmente hacen." },
    { title: "Mantener la exploración interactiva", text: "Las acciones exploratorias revelan patrones recurrentes de acceso a datos. Identificarlos ayuda a diseñar mecanismos para consultar conjuntos de datos multidimensionales, tanto históricos como en tiempo real, con tiempos de respuesta interactivos." },
    { title: "Distribuir el trabajo. Anticipar la solicitud.", text: "La investigación examina una distribución más equilibrada del cómputo entre cliente y servidor, junto con mecanismos proactivos que se ajustan a los cambios en los patrones de consulta. Estos enfoques abordan los retos de escalabilidad y latencia al atender a varios usuarios simultáneamente." },
  ] : [
    { title: "The data-to-insight gap", text: "More data does not automatically mean better decisions. As datasets grow in volume and dimensionality, processing and exploring them becomes more difficult. For time-sensitive applications, waiting for an answer can make that answer less useful." },
    { title: "Make the workload part of the system", text: "My dissertation explores how information about the actual use of data can feed back into analytical systems. Workload-driven views and dynamic transformations offer ways to adapt processing to the queries people really ask." },
    { title: "Keep exploration interactive", text: "Exploratory actions reveal recurring data access patterns. Identifying those patterns helps design mechanisms for querying both live and historical multidimensional datasets with interactive response times." },
    { title: "Distribute the work. Anticipate the request.", text: "The research examines a more balanced split between client-side and server-side computation, alongside proactive mechanisms that adjust to changing retrieval patterns. Together, these approaches address the scalability and latency challenges of serving multiple simultaneous users." },
  ];
  return (
    <article className="shell">
      <header className="page-intro">
        <h1 data-intro>{es ? "Menos espera." : "Less waiting."}<br />{es ? "Más comprensión." : "More understanding."}</h1>
        <p data-intro>{title}.</p>
        <div className="article-meta">
          <span className="chip">{es ? "Tesis doctoral" : "Doctoral dissertation"}</span>
          <span className="chip">{es ? "Universidad de Gante" : "Ghent University"}</span>
          <span className="chip">{es ? "Ingeniería Informática" : "Computer Science Engineering"}</span>
        </div>
      </header>
      <div className="dissertation">
        <div className="thesis-cover">
          <span>{es ? "Universidad de Gante" : "Ghent University"} · IDLab</span>
          <strong>{title}</strong>
          <small>Leandro Ordóñez Ante<br />{es ? "Tesis doctoral" : "Doctoral dissertation"}</small>
        </div>
        <div className="prose">
          <a className="text-link" href="https://cloud.ilabt.imec.be/index.php/s/83jpXHMdsQ4Cem9" data-no-transition>
            {es ? "Leer la tesis (PDF en inglés)" : "Read the dissertation (PDF)"}<Arrow diagonal />
          </a>
          {sections.map((s) => <section key={s.title}><h2>{s.title}</h2><p>{s.text}</p></section>)}
        </div>
      </div>
    </article>
  );
}
