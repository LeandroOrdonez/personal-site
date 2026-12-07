import { SiteLayout, siteMetadata } from "@/components/SiteLayout";

export const metadata = siteMetadata("es");

export default function SpanishLayout({ children }: { children: React.ReactNode }) {
  return <SiteLayout locale="es">{children}</SiteLayout>;
}
