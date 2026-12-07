import type { Metadata } from "next";
import Archive from "@/components/pages/Archive";
import { englishArchive } from "@/data/archive-translation";
import { localizedMetadata } from "@/lib/i18n";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(englishArchive).map((key) => ({ archive: key.split("/") }));
}
export async function generateMetadata({ params }: PageProps<"/[...archive]">): Promise<Metadata> {
  const key = (await params).archive.join("/");
  const entry = englishArchive[key];
  return entry ? localizedMetadata(`/${key}`, "en", entry.title, entry.description) : {};
}
export default async function ArchivePage({ params }: PageProps<"/[...archive]">) {
  return <Archive path={(await params).archive.join("/")} />;
}
