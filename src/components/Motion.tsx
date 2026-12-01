"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import Lenis from "lenis";

export function Motion() {
  const pathname = usePathname();
  const router = useRouter();
  const navigating = useRef(false);
  const first = useRef(true);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    const tick = (time: number) => lenis?.raf(time * 1000);
    const update = () => {
      lenis?.destroy();
      lenis = media.matches
        ? null
        : new Lenis({ autoRaf: false, anchors: true, lerp: 0.12 });
    };
    update();
    media.addEventListener("change", update);
    gsap.ticker.add(tick);
    return () => {
      media.removeEventListener("change", update);
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);
  useEffect(() => {
    const click = async (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const link = (event.target as Element).closest<HTMLAnchorElement>("a");
      if (
        !link ||
        link.target ||
        link.download ||
        link.hasAttribute("data-no-transition")
      )
        return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname)
        return;
      event.preventDefault();
      if (navigating.current) return;
      navigating.current = true;
      const href = url.pathname + url.search + url.hash;
      router.prefetch(href);
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        await gsap.fromTo(
          "#curtain",
          { scaleX: 0, autoAlpha: 1, transformOrigin: "left center" },
          { scaleX: 1, duration: 0.4, ease: "power3.out" },
        );
      }
      router.push(href);
    };
    document.addEventListener("click", click, true);
    return () => document.removeEventListener("click", click, true);
  }, [router]);
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      if (!first.current) {
        gsap.to("#curtain", {
          scaleX: 0,
          transformOrigin: "right center",
          duration: reduced ? 0 : 0.5,
          ease: "power3.out",
          onComplete: () => {
            gsap.set("#curtain", { autoAlpha: 0 });
          },
        });
        document.getElementById("main")?.focus({ preventScroll: true });
      }
      if (!reduced)
        gsap.from("[data-intro]", {
          y: 18,
          duration: 0.8,
          stagger: 0.06,
          ease: "power3.out",
          clearProps: "transform",
        });
    });
    first.current = false;
    navigating.current = false;
    return () => context.revert();
  }, [pathname]);
  return null;
}
