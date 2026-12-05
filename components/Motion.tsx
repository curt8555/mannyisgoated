"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

/**
 * One place for all scroll-linked motion. Elements opt in with data attributes:
 *   data-reveal            fade + rise
 *   data-reveal="mask"     vertical clip reveal (images)
 *   data-reveal="mask-x"   horizontal clip reveal
 *   data-reveal="lines"    children `.rl > span` rise line by line
 *   data-stagger           children with data-reveal animate in sequence
 *   data-parallax="0.15"   image drifts on scroll (fraction of its height)
 * Content is fully visible without JS or with reduced motion: the hidden
 * start state only applies once `html.motion` is set below.
 */
export default function Motion() {
  const pathname = usePathname();

  // Smooth scrolling, once.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;
    lenis = new Lenis({ duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), anchors: { offset: -80 } });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // Per-page reveals.
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lenis?.scrollTo(0, { immediate: true });
    if (reduce) {
      root.classList.remove("motion");
      return;
    }
    root.classList.add("motion");
    (window as unknown as { __motion?: boolean }).__motion = true;

    const ctx = gsap.context(() => {
      const ease = "expo.out";
      const done = new WeakSet<Element>();

      const play = (el: HTMLElement, delay = 0) => {
        if (done.has(el)) return;
        done.add(el);
        const kind = el.dataset.reveal;
        if (kind === "mask") {
          gsap.to(el, { clipPath: "inset(0% 0 0 0)", duration: 1.5, ease: "expo.inOut", delay });
          const inner = el.querySelector("img");
          if (inner) gsap.fromTo(inner, { scale: 1.18 }, { scale: 1, duration: 2.1, ease, delay });
        } else if (kind === "mask-x") {
          gsap.to(el, { clipPath: "inset(0 0% 0 0)", duration: 1.4, ease: "expo.inOut", delay });
        } else if (kind === "lines") {
          gsap.fromTo(el.querySelectorAll(".rl > span"), { yPercent: 105, y: 0 }, { yPercent: 0, y: 0, duration: 1.25, ease, stagger: 0.09, delay });
        } else {
          gsap.to(el, { opacity: 1, y: 0, duration: 1.1, ease, delay });
        }
      };

      // groups
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-reveal]");
        ScrollTrigger.create({
          trigger: group,
          start: "top 85%",
          once: true,
          onEnter: () => items.forEach((el, i) => play(el, i * 0.1)),
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        if (el.closest("[data-stagger]")) return;
        ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: () => play(el) });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = parseFloat(el.dataset.parallax || "0.12");
        gsap.fromTo(
          el,
          { yPercent: -amount * 50 },
          {
            yPercent: amount * 50,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement || el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });

    // Fonts and images can change layout after first paint.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
