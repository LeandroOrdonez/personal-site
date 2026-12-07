import records from "./archive.json";

export type ArchiveEntry = { title: string; description: string; html: string };
export const englishArchive = Object.fromEntries(
  Object.entries(records).filter(([key]) => !key.startsWith("es-co")),
) as Record<string, ArchiveEntry>;

export function articleSource(slug: string) {
  const html = englishArchive[`ideas/${slug}`].html;
  return {
    figure(index: number, caption: string) {
      const figure = html.match(/<figure\b[\s\S]*?<\/figure>/g)?.[index];
      if (!figure) throw new Error(`Missing source figure: ${slug}/${index}`);
      const alt = caption.replace(/<[^>]+>/g, "").replace(/"/g, "&quot;");
      return figure.replace(/alt="[^"]*"/, `alt="${alt}"`).replace(/<figcaption>[\s\S]*?<\/figcaption>/, `<figcaption><p>${caption}</p></figcaption>`);
    },
    code(index: number) {
      const block = html.match(/<pre\b[\s\S]*?<\/pre>/g)?.[index];
      if (!block) throw new Error(`Missing source code: ${slug}/${index}`);
      return block;
    },
  };
}
