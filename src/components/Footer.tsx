import Link from "next/link";
import { site } from "@/data/site";
import { Arrow } from "./Arrow";

export function Footer() {
  return (
    <footer className="footer shell" id="contact">
      <div className="footer-call">
        <h2>
          Have a good
          <br />
          data problem?
        </h2>
        <a href={`mailto:${site.email}`} className="text-link large-link">
          Let’s talk <Arrow diagonal />
        </a>
      </div>
      <div className="footer-bottom">
        <span>© 2026 {site.shortName}</span>
        <div>
          {site.socials.map((s) => (
            <a key={s.label} href={s.href}>
              {s.label}
              <Arrow diagonal />
            </a>
          ))}
          <Link href="/es-co" lang="es">
            Español
            <Arrow diagonal />
          </Link>
        </div>
        <span>Built with curiosity.</span>
      </div>
    </footer>
  );
}
