"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Arrow } from "./Arrow";
import { localePath, unlocalizePath, type Locale } from "@/lib/i18n";

export function Header({ locale }: { locale: Locale }) {
  const path = unlocalizePath(usePathname());
  const es = locale === "es";
  const items = [
    { label: es ? "Proyectos" : "Work", href: "/#work", current: path.startsWith("/work") },
    { label: es ? "Investigación" : "Research", href: "/publications", current: path === "/publications" || path === "/phd" },
    { label: es ? "Notas" : "Scrapbook", href: "/ideas", current: path.startsWith("/ideas") },
    { label: es ? "Sobre mí" : "About", href: "/about", current: path === "/about" },
  ];
  return (
    <header className="header shell">
      <Link className="brand" href={localePath("/", locale)}>
        <svg width="30" height="34" viewBox="0 0 30 34" fill="none" aria-hidden="true">
          <path d="M3 2v29h25M12 2v20h16" stroke="currentColor" strokeWidth="3" />
        </svg>
        <span>Leandro<br />Ordóñez Ante<span className="brand-dot">.</span></span>
      </Link>
      <nav aria-label={es ? "Navegación principal" : "Main navigation"}>
        {items.map((item) => (
          <Link className="nav-link" key={item.href} href={localePath(item.href, locale)} aria-current={item.current ? "page" : undefined}>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <a className="contact-button" href="mailto:leandro.ordonez.ante@gmail.com">
        <span>{es ? "Hablemos" : "Let’s talk"}</span><Arrow diagonal />
      </a>
    </header>
  );
}
