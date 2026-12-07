import Link from "next/link";
import { Arrow } from "@/components/Arrow";

export default function NotFound() {
  return (
    <section className="not-found shell">
      <div className="not-found-code" aria-hidden="true">∅ 404</div>
      <h1>Esta consulta no dio resultados.</h1>
      <p>La página puede haberse movido o la dirección no ser correcta. Todavía queda mucho por descubrir.</p>
      <Link className="text-link" href="/es-co">Volver a un punto conocido<Arrow /></Link>
    </section>
  );
}
