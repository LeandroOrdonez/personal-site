"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath, unlocalizePath, type Locale } from "@/lib/i18n";
import { site } from "@/data/site";
import { Arrow } from "./Arrow";

export function Footer({ locale }: { locale: Locale }) {
  const es = locale === "es";
  const equivalent = localePath(unlocalizePath(usePathname()), es ? "en" : "es");
  return (
    <footer className="footer shell" id="contact">
      <div className="footer-call">
        <h2>{es ? "¿Un buen reto" : "Have a good"}<br />{es ? "con datos?" : "data problem?"}</h2>
        <a href={`mailto:${site.email}`} className="text-link large-link">
          {es ? "Hablemos" : "Let’s talk"} <Arrow diagonal />
        </a>
      </div>
      <div className="footer-bottom">
        <span>© 2026 {site.shortName}</span>
        <div>
          {site.socials.map((s) => (
            <a key={s.label} href={s.href}>{s.label}<Arrow diagonal /></a>
          ))}
          <Link href={equivalent} lang={es ? "en" : "es-CO"} hrefLang={es ? "en" : "es-CO"} data-no-transition>
            {es ? "English" : "Español"}<Arrow diagonal />
          </Link>
        </div>
        <span>{es ? "Hecho con curiosidad." : "Built with curiosity."}</span>
      </div>
    </footer>
  );
}
