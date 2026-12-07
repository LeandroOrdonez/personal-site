import Link from "next/link";
import NotFound from "./(en)/not-found";
import { SiteLayout, siteMetadata } from "@/components/SiteLayout";

export const metadata = {
  ...siteMetadata("en"),
  title: "No result found | Leandro Ordóñez Ante",
  description: "This address does not point to a page. Esta dirección no corresponde a ninguna página.",
};

export default function GlobalNotFound() {
  return (
    <SiteLayout locale="en">
      <NotFound />
      <p className="shell" lang="es-CO"><Link className="text-link" href="/es-co" data-no-transition>Volver al inicio en español</Link></p>
    </SiteLayout>
  );
}
