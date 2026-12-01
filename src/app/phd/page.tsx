import type { Metadata } from "next";
import { Arrow } from "@/components/Arrow";
export const metadata: Metadata = {
  title: "Doctoral research",
  description:
    "Leandro Ordóñez Ante’s doctoral research at Ghent University: enabling interactive querying for latency-sensitive applications on big datasets.",
  alternates: { canonical: "/phd" },
};
export default function PhD() {
  return (
    <article className="shell">
      <header className="page-intro">
        <h1 data-intro>
          Less waiting.
          <br />
          More understanding.
        </h1>
        <p data-intro>
          Enabling interactive querying for latency-sensitive applications on
          big datasets.
        </p>
        <div className="article-meta">
          <span className="chip">Doctoral dissertation</span>
          <span className="chip">Ghent University</span>
          <span className="chip">Computer Science Engineering</span>
        </div>
      </header>
      <div className="dissertation">
        <div className="thesis-cover">
          <span>Ghent University · IDLab</span>
          <strong>
            Enabling interactive querying for latency-sensitive applications on
            big datasets
          </strong>
          <small>
            Leandro Ordóñez Ante
            <br />
            Doctoral dissertation
          </small>
        </div>
        <div className="prose">
          <a
            className="text-link"
            href="https://cloud.ilabt.imec.be/index.php/s/83jpXHMdsQ4Cem9"
            data-no-transition
          >
            Read the dissertation (PDF)
            <Arrow diagonal />
          </a>
          <section>
            <h2>The data-to-insight gap</h2>
            <p>
              More data does not automatically mean better decisions. As
              datasets grow in volume and dimensionality, processing and
              exploring them becomes more difficult. For time-sensitive
              applications, waiting for an answer can make that answer less
              useful.
            </p>
          </section>
          <section>
            <h2>Make the workload part of the system</h2>
            <p>
              My dissertation explores how information about the actual use of
              data can feed back into analytical systems. Workload-driven views
              and dynamic transformations offer ways to adapt processing to the
              queries people really ask.
            </p>
          </section>
          <section>
            <h2>Keep exploration interactive</h2>
            <p>
              Exploratory actions reveal recurring data access patterns.
              Identifying those patterns helps design mechanisms for querying
              both live and historical multidimensional datasets with
              interactive response times.
            </p>
          </section>
          <section>
            <h2>Distribute the work. Anticipate the request.</h2>
            <p>
              The research examines a more balanced split between client-side
              and server-side computation, alongside proactive mechanisms that
              adjust to changing retrieval patterns. Together, these approaches
              address the scalability and latency challenges of serving multiple
              simultaneous users.
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
