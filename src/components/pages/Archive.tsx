import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/Arrow";
import { englishArchive } from "@/data/archive-translation";
import { archiveEs } from "@/data/archive-es";
import aggregationListings from "@/data/aggregation-listings.json";
import { localePath, type Locale } from "@/lib/i18n";

export default function Archive({ path, locale = "en" }: { path: string; locale?: Locale }) {
  const es = locale === "es";
  const entry = (es ? archiveEs : englishArchive)[path];
  if (!entry) notFound();
  let html = entry.html;
  if (path === "ideas/continuous-aggregation-kafka-streams") {
    let index = 0;
    html = html.replace(/<p><a href="https:\/\/gist\.github\.com\/LeandroOrdonez\/aadca09b9aaa41a3b61c41796f3581d1">[^<]*<\/a><\/p>/g, () => {
      const { name, code } = aggregationListings.files[index++];
      const escaped = code.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
      const href = `${aggregationListings.gist}#file-${name.toLowerCase().replaceAll(".", "-")}`;
      const label = es ? "Ver en GitHub Gist" : "View on GitHub Gist";
      return `<figure class="source-listing"><pre tabindex="0" role="region" aria-label="${name}"><code class="language-java">${escaped}</code></pre><figcaption><span>${name}</span> · <a href="${href}">${label}</a></figcaption></figure>`;
    });
    if (index !== aggregationListings.files.length) throw new Error("Missing aggregation source listings");
  }
  return (
    <article className="shell reading-page">
      <header className="page-intro">
        <Link className="breadcrumb" href={localePath("/ideas", locale)}><Arrow />{es ? "Volver al cuaderno de notas" : "Back to the scrapbook"}</Link>
        <h1 data-intro>{entry.title}</h1>
      </header>
      <div className="prose archive-prose" dangerouslySetInnerHTML={{ __html: html }} />
      {path.endsWith("my-finance") && <p className="archive-note">{es ? "La ilustración del panel es un fotograma de la demostración original grabada." : "The dashboard illustration is a still frame of the original recorded demo."}</p>}
      <Link className="text-link reading-back" href={localePath("/ideas", locale)}>{es ? "Más notas del cuaderno" : "More from the scrapbook"}<Arrow /></Link>
    </article>
  );
}
