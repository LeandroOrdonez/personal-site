import type { Metadata } from "next";
import { projects } from "@/data/site";
import Work from "@/components/pages/Work";
import { localizedMetadata } from "@/lib/i18n";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? localizedMetadata(`/work/${slug}`, "en", project.title, project.description) : {};
}
export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  return <Work slug={(await params).slug} />;
}
