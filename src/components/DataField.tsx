"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { pointAt } from "@/lib/points";

import type { Locale } from "@/lib/i18n";

export function DataField({ locale = "en" }: { locale?: Locale }) {
  const es = locale === "es";
  const root = useRef<HTMLDivElement>(null);
  const state = useRef({ phase: 1 });
  const [structured, setStructured] = useState(true);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const driver = state.current;
    const points = [...el.querySelectorAll("circle")];
    let visible = true;
    let lastPhase = 1;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sculpture = el.querySelector<SVGSVGElement>(".point-sculpture");
    const rotate = gsap.quickSetter(sculpture, "rotation", "deg");
    const draw = (time: number) => {
      if (!visible || document.hidden || media.matches) return;
      rotate(Math.sin(time * 0.2) * 2.5);
      if (lastPhase === driver.phase) return;
      lastPhase = driver.phase;
      points.forEach((point, index) => {
        const p = pointAt(index, driver.phase, 0.28);
        point.setAttribute("cx", String(p.x));
        point.setAttribute("cy", String(p.y));
        point.setAttribute("r", String(p.r));
        point.setAttribute("opacity", String(p.opacity));
      });
    };
    const change = () => {
      if (media.matches) gsap.set(sculpture, { rotation: 0 });
    };
    media.addEventListener("change", change);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(el);
    gsap.ticker.add(draw);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", change);
      gsap.set(sculpture, { clearProps: "transform" });
      gsap.ticker.remove(draw);
      gsap.killTweensOf(driver);
    };
  }, []);
  const toggle = () => {
    const next = !structured;
    setStructured(next);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.to(state.current, {
      phase: next ? 1 : 0,
      duration: reduced ? 0 : 1.1,
      ease: "power3.out",
    });
    if (reduced)
      root.current?.querySelectorAll("circle").forEach((point, index) => {
        const p = pointAt(index, next ? 1 : 0, 0.28);
        point.setAttribute("cx", String(p.x));
        point.setAttribute("cy", String(p.y));
      });
  };
  return (
    <div className="data-field" ref={root}>
      <div className="field-top">
        <span>{es ? "Un estudio en dimensiones" : "A study in dimensions"}</span>
        <span aria-hidden="true">x / y / z</span>
      </div>
      <svg
        className="point-sculpture"
        viewBox="0 0 480 440"
        role="img"
        aria-label={es ? "Escultura generativa de puntos que muestra datos organizándose en una superficie toroidal" : "Generative point sculpture illustrating data resolving into an ordered toroidal surface"}
      >
        <path
          d="M30 260 240 365 450 260M240 365V58"
          fill="none"
          stroke="currentColor"
          strokeWidth=".5"
          opacity=".14"
        />
        {Array.from({ length: 792 }, (_, index) => {
          const p = pointAt(index, 1, 0.28);
          return (
            <circle
              key={index}
              cx={p.x}
              cy={p.y}
              r={p.r}
              opacity={p.opacity}
              fill="currentColor"
            />
          );
        })}
      </svg>
      <div className="field-bottom">
        <span className="field-caption">{es ? "La complejidad, en perspectiva." : "Complexity, in perspective."}</span>
        <button
          onClick={toggle}
          aria-pressed={!structured}
          className="field-toggle"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="m2 5 3-3m-3 0h3v3m9 6-3 3m3 0h-3v-3M6 10l4-4"
              stroke="currentColor"
              strokeWidth="1.3"
            />
          </svg>
          {structured ? (es ? "Dispersar" : "Disperse") : (es ? "Ordenar" : "Resolve")}
        </button>
      </div>
    </div>
  );
}
