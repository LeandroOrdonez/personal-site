export function Artwork({ kind }: { kind: string }) {
  if (kind === "finance")
    return (
      <div
        className="artwork finance-art"
        aria-label="MyFinance typographic project artwork"
        role="img"
      >
        <div className="art-top">
          <span>
            Personal data.
            <br />
            Personal control.
          </span>
          <span>
            Self-hosted
            <br />
            by design
          </span>
        </div>
        <div className="finance-symbol" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="art-bottom">
          <strong>
            MyFinance<span>↗</span>
          </strong>
          <span>Clarity starts at home.</span>
        </div>
      </div>
    );
  return (
    <div
      className="artwork explora-art"
      role="img"
      aria-label="EXPLORA conceptual artwork showing a multidimensional grid"
    >
      <div className="art-top">
        <span>
          From dimensions
          <br />
          to discoveries.
        </span>
        <span>
          UGent / IDLab
          <br />
          Research
        </span>
      </div>
      <svg
        className="lattice"
        viewBox="0 0 600 360"
        fill="none"
        aria-hidden="true"
      >
        {Array.from({ length: 15 }, (_, i) => (
          <g
            key={i}
            stroke="currentColor"
            strokeWidth=".8"
            opacity={0.3 + i * 0.035}
          >
            <path
              d={`M${90 + i * 23} ${75 + i * 2} L${55 + i * 27} ${220 + i * 3} L${230 + i * 18} ${310 - i * 8} L${260 + i * 15} ${160 - i * 4} Z`}
            />
            <path
              d={`M${90 + i * 23} ${75 + i * 2} L${260 + i * 15} ${160 - i * 4}`}
            />
          </g>
        ))}
      </svg>
      <div className="art-bottom">
        <strong>EXPLORA</strong>
        <span>Query. Explore. Understand.</span>
      </div>
    </div>
  );
}
