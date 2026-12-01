import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = {
  title: "No result found",
  description:
    "This address does not point to a page. Return to Leandro Ordóñez Ante’s work, research and writing.",
};
import { Arrow } from "@/components/Arrow";
export default function NotFound() {
  return (
    <section className="not-found shell">
      <div className="not-found-code" aria-hidden="true">
        ∅ 404
      </div>
      <h1>This query came up empty.</h1>
      <p>
        The page may have moved, or the address might be a little off. There’s
        still plenty to discover.
      </p>
      <Link className="text-link" href="/">
        Back to a known point
        <Arrow />
      </Link>
    </section>
  );
}
