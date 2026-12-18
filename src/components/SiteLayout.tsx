import type { Metadata } from "next";
import Script from "next/script";
import { Manrope, IBM_Plex_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Motion } from "@/components/Motion";
import { site } from "@/data/site";
import { siteEs } from "@/data/site-es";
import { localizedMetadata, type Locale } from "@/lib/i18n";
import "@/app/globals.css";

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});
const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});
export function siteMetadata(locale: Locale): Metadata {
  const content = locale === "es" ? siteEs : site;
  return {
    ...localizedMetadata("/", locale, `${site.name} | ${site.role}`, content.description),
    metadataBase: new URL(site.url),
    title: {
      default: `${site.name} | ${site.role}`,
      template: "%s | Leandro Ordóñez Ante",
    },
  };
}

export function SiteLayout({ children, locale }: { children: React.ReactNode; locale: Locale }) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    worksFor: { "@type": "Organization", name: site.employer },
    url: site.url,
    email: site.email,
    sameAs: site.socials.map((s) => s.href),
  };
  return (
    <html lang={locale === "es" ? "es-CO" : "en"} className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="midnight")document.documentElement.dataset.theme="midnight"}catch(e){}`,
          }}
        />
        <a className="skip-link" href="#main">
          {locale === "es" ? "Saltar al contenido" : "Skip to content"}
        </a>
        <div id="curtain" aria-hidden="true" />
        <Header locale={locale} />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer locale={locale} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(person).replace(/</g, "\\u003c"),
          }}
        />
        <Motion />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-7HZJ3L2M6V" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-7HZJ3L2M6V');`}
        </Script>
      </body>
    </html>
  );
}
