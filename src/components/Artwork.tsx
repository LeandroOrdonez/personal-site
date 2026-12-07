import type { Locale } from "@/lib/i18n";

export function Artwork({ kind, locale = "en" }: { kind: string; locale?: Locale }) {
  const es = locale === "es";
  if (kind === "finance")
    return (
      <div className="artwork finance-art" aria-label={es ? "Composición tipográfica del proyecto MyFinance" : "MyFinance typographic project artwork"} role="img">
        <div className="art-top">
          <span>{es ? "Datos personales." : "Personal data."}<br />{es ? "Control personal." : "Personal control."}</span>
          <span>{es ? "Autoalojado" : "Self-hosted"}<br />{es ? "desde el diseño" : "by design"}</span>
        </div>
        <div className="finance-symbol" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /></div>
        <div className="art-bottom">
          <strong>MyFinance<span>↗</span></strong>
          <span>{es ? "La claridad empieza en casa." : "Clarity starts at home."}</span>
        </div>
      </div>
    );
  if (kind === "plotlines")
    return (
      <div className="artwork plotlines-art" role="img" aria-label={es ? "Composición geométrica estilo Mondrian del proyecto Plotlines" : "Mondrian-style geometric artwork for Plotlines"}>
        <div className="art-top">
          <span>{es ? "Tus palabras," : "Your words,"}<br />{es ? "convertidas en forma." : "made into form."}</span>
          <span>{es ? "Texto" : "Text"} → {es ? "Arte" : "Art"}<br />{es ? "Determinista" : "Deterministic"}</span>
        </div>
        <div className="plotlines-grid" aria-hidden="true"><span /><span /><span /><span /><span /><span /><span /></div>
        <div className="art-bottom">
          <strong>Plotlines<span>↗</span></strong>
          <span>{es ? "Tus palabras, visualizadas para siempre." : "Your words, visualized forever."}</span>
        </div>
      </div>
    );
  return (
    <div className="artwork explora-art" role="img" aria-label={es ? "Ilustración conceptual de EXPLORA con una cuadrícula multidimensional" : "EXPLORA conceptual artwork showing a multidimensional grid"}>
      <div className="art-top">
        <span>{es ? "De las dimensiones" : "From dimensions"}<br />{es ? "a los hallazgos." : "to discoveries."}</span>
        <span>UGent / IDLab<br />{es ? "Investigación" : "Research"}</span>
      </div>
      <svg className="lattice" viewBox="0 0 600 360" fill="none" aria-hidden="true">
        {Array.from({ length: 15 }, (_, i) => (
          <g key={i} stroke="currentColor" strokeWidth=".8" opacity={0.3 + i * 0.035}>
            <path d={`M${90 + i * 23} ${75 + i * 2} L${55 + i * 27} ${220 + i * 3} L${230 + i * 18} ${310 - i * 8} L${260 + i * 15} ${160 - i * 4} Z`} />
            <path d={`M${90 + i * 23} ${75 + i * 2} L${260 + i * 15} ${160 - i * 4}`} />
          </g>
        ))}
      </svg>
      <div className="art-bottom">
        <strong>EXPLORA</strong>
        <span>{es ? "Consultar. Explorar. Comprender." : "Query. Explore. Understand."}</span>
      </div>
    </div>
  );
}
