"use client";

import { useEffect } from "react";

/** Marks [data-reveal] rows as they enter the viewport; CSS draws the answer in from the split line. */
export default function Reveal() {
  useEffect(() => {
    const rows = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    if (!("IntersectionObserver" in window)) { rows.forEach((r) => (r.dataset.in = "")); return; }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { (e.target as HTMLElement).dataset.in = ""; io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -18% 0px" },
    );
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);
  return null;
}
