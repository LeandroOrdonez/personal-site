"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Arrow } from "./Arrow";
import { localePath, unlocalizePath, type Locale } from "@/lib/i18n";

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function Header({ locale }: { locale: Locale }) {
  const path = unlocalizePath(usePathname());
  const es = locale === "es";
  const midnight = useSyncExternalStore(
    subscribeTheme,
    () => document.documentElement.dataset.theme === "midnight",
    () => false,
  );
  const toggleTheme = () => {
    const next = !midnight;
    if (next) document.documentElement.dataset.theme = "midnight";
    else document.documentElement.removeAttribute("data-theme");
    try {
      if (next) localStorage.setItem("theme", "midnight");
      else localStorage.removeItem("theme");
    } catch {}
  };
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
      <button
        type="button"
        className="theme-toggle"
        onClick={toggleTheme}
        aria-pressed={midnight}
        aria-label={es ? "Cambiar entre tema claro y oscuro" : "Toggle light and dark theme"}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="8" cy="8" r="6.4" fill="#13285a" stroke="currentColor" strokeWidth="1" />
          <circle cx="11" cy="11" r="2.6" fill="#ff5a12" />
        </svg>
      </button>
    </header>
  );
}
