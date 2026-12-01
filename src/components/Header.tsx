"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Arrow } from "./Arrow";

export function Header() {
  const path = usePathname();
  const items = [
    { label: "Work", href: "/#work", current: path.startsWith("/work") },
    {
      label: "Research",
      href: "/publications",
      current: path === "/publications" || path === "/phd",
    },
    { label: "Scrapbook", href: "/ideas", current: path === "/ideas" },
    { label: "About", href: "/about", current: path === "/about" },
  ];
  return (
    <header className="header shell">
      <Link className="brand" href="/">
        <svg
          width="30"
          height="34"
          viewBox="0 0 30 34"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 2v29h25M12 2v20h16"
            stroke="currentColor"
            strokeWidth="3"
          />
        </svg>
        <span>
          Leandro
          <br />
          Ordóñez Ante<span className="brand-dot">.</span>
        </span>
      </Link>
      <nav aria-label="Main navigation">
        {items.map((item) => (
          <Link
            className="nav-link"
            key={item.label}
            href={item.href}
            aria-current={item.current ? "page" : undefined}
          >
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <a
        className="contact-button"
        href="mailto:leandro.ordonez.ante@gmail.com"
      >
        <span>Let’s talk</span>
        <Arrow diagonal />
      </a>
    </header>
  );
}
