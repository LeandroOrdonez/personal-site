import type { Metadata } from "next";
import { publications, site } from "@/data/site";
import { Arrow } from "@/components/Arrow";
export const metadata: Metadata = {
  title: "Publications",
  description:
    "Research by Leandro Ordóñez Ante on interactive querying, distributed data, immersive video and semantic web technologies, from 2012 to 2022.",
  alternates: { canonical: "/publications" },
};
export default function Publications() {
  return (
    <div className="shell">
      <header className="page-intro">
        <h1 data-intro>
          Research is a<br />
          conversation.
        </h1>
        <p data-intro>
          My contributions, as author and co-author, to making data systems
          faster, more adaptive and more useful.
        </p>
        <a className="text-link" href={site.socials[2].href}>
          Find me on Google Scholar
          <Arrow diagonal />
        </a>
      </header>
      <section className="archive" aria-label="Publications">
        <div className="publication-list">
          {publications.map((p) => (
            <a className="publication-row" key={p.title} href={p.href}>
              <span className="pub-year">{p.year}</span>
              <h2>{p.title}</h2>
              <span className="pub-journal">{p.journal}</span>
              <Arrow diagonal />
            </a>
          ))}
        </div>
        <p className="archive-note">
          Publication years follow the final journal or conference edition. Full
          author lists and citation details are available at the linked
          publishers.
        </p>
      </section>
    </div>
  );
}
