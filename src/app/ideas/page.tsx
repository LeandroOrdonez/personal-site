import type { Metadata } from "next";
import Link from "next/link";
import { notes } from "@/data/site";
import { Arrow } from "@/components/Arrow";
export const metadata: Metadata = {
  title: "Scrapbook",
  description:
    "Notes from Leandro Ordóñez Ante on data engineering, Kafka Streams, self-hosted software and the practical lessons of building with AI.",
  alternates: { canonical: "/ideas" },
};
export default function Ideas() {
  return (
    <div className="shell">
      <header className="page-intro">
        <h1 data-intro>
          A working
          <br />
          scrapbook.
        </h1>
        <p data-intro>
          Things I’ve built, problems I’ve untangled, and notes worth keeping
          for the next time.
        </p>
      </header>
      <section className="archive" aria-label="Writing and notes">
        {notes.map((n) => (
          <Link className="note-row" key={n.title} href={n.href}>
            <time>{n.date}</time>
            <div>
              <h2>{n.title}</h2>
              <p>{n.tag}</p>
            </div>
            <Arrow diagonal />
          </Link>
        ))}
        <p className="archive-note">
          Original notes, preserved in full. You can also read the{" "}
          <Link href="/ideas/my-finance">complete MyFinance write-up</Link>{" "}
          alongside the new project overview.
        </p>
      </section>
    </div>
  );
}
