import type { Metadata } from "next";
import { site } from "@/data/site";
import { Arrow } from "@/components/Arrow";
export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Leandro Ordóñez Ante: data engineer at Yazzoom, BitBang Company co-founder and Ghent University PhD working across research and applied engineering.",
  alternates: { canonical: "/about" },
};
export default function About() {
  return (
    <div className="shell">
      <header className="page-intro">
        <h1 data-intro>
          Curiosity is
          <br />
          the common thread.
        </h1>
        <p data-intro>
          Research, entrepreneurship, engineering. Different settings, the same
          desire to understand how things work.
        </p>
      </header>
      <div className="bio-layout">
        <div className="bio-block">
          <span>Leandro Ordóñez Ante</span>
          <div>
            <strong>
              Ask.
              <br />
              Build.
              <br />
              Understand.
            </strong>
            <small>Colombia → Belgium</small>
          </div>
          <span>Data engineer & researcher</span>
        </div>
        <div className="prose">
          <h2>Hello, I’m Leandro.</h2>
          <p>{site.biography}</p>
          <p>{site.journey}</p>
          <h2>From research to practice</h2>
          <p>{site.current}</p>
          <p>
            As co-founder of{" "}
            <a href="https://thebitbang.company">BitBang Company</a>, I helped
            organizations across South and Central America work with big data
            and analytics. My PhD at{" "}
            <a href="https://idlab.technology/">UGent’s IDLab</a> focused on
            interactive querying for latency-sensitive applications on large
            datasets.
          </p>
          <h2>The working toolkit</h2>
          <p>
            I combine academic rigor with hands-on engineering, from modeling a
            problem to building the systems around it.
          </p>
          <ul className="skill-list">
            {[
              "Python",
              "Spark",
              "Kafka",
              "Kubernetes",
              "scikit-learn",
              "JavaScript",
              "Java",
              "SQL & NoSQL",
            ].map((s) => (
              <li className="chip" key={s}>
                {s}
              </li>
            ))}
          </ul>
          <h2>Compare notes?</h2>
          <p>
            I’m always interested in thoughtful conversations about data
            infrastructure, applied machine learning and building useful
            software.
          </p>
          <a className="text-link" href={`mailto:${site.email}`}>
            Email me
            <Arrow diagonal />
          </a>
        </div>
      </div>
    </div>
  );
}
