import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/site";
import { Arrow } from "@/components/Arrow";
import { Artwork } from "@/components/Artwork";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project
    ? {
        title: project.title,
        description: project.description,
        alternates: { canonical: `/work/${slug}` },
      }
    : {};
}
export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  return (
    <article className="shell">
      <header className="page-intro">
        <Link href="/#work" className="breadcrumb">
          <Arrow />
          Back to work
        </Link>
        <h1 data-intro>{p.title}</h1>
        <p data-intro>{p.summary}</p>
        <div className="article-meta">
          {p.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>
      </header>
      <div className="work-cover">
        <Artwork kind={p.artwork} />
      </div>
      <div className="work-body">
        <aside className="work-aside">
          <p>
            {p.category}
            <br />
            {p.year}
            <br />
            Conceptual project artwork
          </p>
          <a className="text-link" href={p.link}>
            {p.linkLabel}
            <Arrow diagonal />
          </a>
        </aside>
        <div className="prose">
          {p.sections.map((s) => (
            <section key={s.title}>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </section>
          ))}
        </div>
      </div>
      <Link className="next-project" href={`/work/${next.slug}`}>
        <span>Next project</span>
        <strong>{next.title}</strong>
        <Arrow />
      </Link>
    </article>
  );
}
