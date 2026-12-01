import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { DataField } from "@/components/DataField";
import { Artwork } from "@/components/Artwork";
import { projects, publications, site, notes } from "@/data/site";

export default function Home() {
  return (
    <>
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="hero-heading">
          <div className="hero-role" data-intro>
            <span className="status-dot" />
            Data engineer. Researcher. Builder.
          </div>
          <h1 id="hero-title" data-intro>
            Making data
            <br />
            make sense<span className="period">.</span>
          </h1>
          <p className="hero-intro" data-intro>
            {site.intro}
          </p>
          <Link href="#work" className="text-link hero-link" data-intro>
            Discover my work <Arrow />
          </Link>
        </div>
        <DataField />
        <div className="hero-bottom">
          <span>Based in Ghent, Belgium</span>
          <span>PhD in Computer Science Engineering</span>
          <Link
            href="#work"
            aria-label="Keep exploring: scroll to selected work"
            className="scroll-link"
          >
            <span>Keep exploring</span>
            <svg
              width="18"
              height="22"
              viewBox="0 0 18 22"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M9 2v17m-6-6 6 6 6-6"
                stroke="currentColor"
                strokeWidth="1.3"
              />
            </svg>
          </Link>
        </div>
      </section>
      <section
        className="work-section shell"
        id="work"
        aria-labelledby="work-heading"
      >
        <div className="section-heading">
          <h2 id="work-heading">Ideas, put to work.</h2>
          <p>
            Research that asks better questions.
            <br />
            Software that makes the answers useful.
          </p>
        </div>
        <div className="project-grid">
          {projects.map((p) => (
            <article className={`project project-${p.artwork}`} key={p.slug}>
              <Link href={`/work/${p.slug}`} className="project-link">
                <Artwork kind={p.artwork} />
                <div className="project-title">
                  <h3>{p.title}</h3>
                  <Arrow diagonal />
                </div>
                <p>{p.summary}</p>
                <div className="project-meta">
                  <span>{p.category}</span>
                  <span>{p.year}</span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <section
        className="research-section shell"
        aria-labelledby="research-title"
      >
        <div className="section-heading">
          <div>
            <h2 id="research-title">Research, shared.</h2>
            <p className="heading-description">
              A few contributions to a bigger conversation.
            </p>
          </div>
          <Link href="/publications" className="text-link">
            All publications <Arrow />
          </Link>
        </div>
        <div className="publication-list">
          {publications.slice(0, 3).map((p) => (
            <a className="publication-row" href={p.href} key={p.title}>
              <span className="pub-year">{p.year}</span>
              <h3>{p.title}</h3>
              <span className="pub-journal">{p.journal}</span>
              <Arrow diagonal />
            </a>
          ))}
        </div>
        <Link href="/phd" className="thesis-link">
          <span className="thesis-icon" aria-hidden="true">
            PhD
          </span>
          <span>
            <strong>Want to go deeper?</strong>
            <br />
            Read my doctoral research on low-latency querying.
          </span>
          <Arrow diagonal />
        </Link>
      </section>
      <section className="about-section">
        <div className="shell about-grid">
          <div>
            <div className="about-mark" aria-hidden="true">
              ↳
            </div>
            <h2>
              A researcher’s mind.
              <br />
              An engineer’s hands.
            </h2>
            <span className="about-location">Colombia → Belgium</span>
          </div>
          <div className="about-copy">
            <p>{site.biography}</p>
            <p>{site.journey}</p>
            <Link href="/about" className="text-link">
              A little more about me <Arrow />
            </Link>
            <div className="toolkit">
              <span>In my toolkit</span>
              <p>
                Python / Spark / Kafka / Kubernetes
                <br />
                Machine learning / Distributed systems
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="notes-section shell">
        <div className="section-heading">
          <h2>From the scrapbook.</h2>
          <Link href="/ideas" className="text-link">
            All notes <Arrow />
          </Link>
        </div>
        <Link className="note-feature" href={notes[0].href}>
          <div>
            <span className="note-date">{notes[0].date}</span>
            <h3>
              What happens when a data engineer gets tired of spreadsheets?
            </h3>
          </div>
          <div>
            <p>
              A personal finance dashboard, a little machine learning, and a
              more disciplined way of building with AI.
            </p>
            <span className="text-link">
              The MyFinance story <Arrow diagonal />
            </span>
          </div>
        </Link>
      </section>
    </>
  );
}
