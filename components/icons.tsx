// Line icons on a 38px grid, 1.5 stroke (DESIGN.md: Icons). Authored for this site.
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = { viewBox: "0 0 38 38", "aria-hidden": true, focusable: false } as const;

export const icons = {
  hotels: (p: P) => (
    <svg {...base} {...p}><path d="M5 29h28M7 29a12 12 0 0 1 24 0" /><path d="M19 17v-3m-2.5 0h5" /><path d="M3 33h32" /></svg>
  ),
  restaurants: (p: P) => (
    <svg {...base} {...p}><path d="M4 27h30M6 27a13 13 0 0 1 26 0" /><path d="M19 14v-2.5" /><circle cx="19" cy="10" r="1.6" /><path d="M3 31h32" /></svg>
  ),
  events: (p: P) => (
    <svg {...base} {...p}><path d="M9 5h7l-.6 7.5a2.9 2.9 0 0 1-5.8 0z" /><path d="M12.5 15.5V31m-3.5 0h7" /><path d="M22 5h7l-.6 7.5a2.9 2.9 0 0 1-5.8 0z" /><path d="M25.5 15.5V31m-3.5 0h7" /><path d="M9.3 9h6.4M22.3 9h6.4" /></svg>
  ),
  hospitals: (p: P) => (
    <svg {...base} {...p}><circle cx="19" cy="19" r="14" /><path d="M16 11h6v5h5v6h-5v5h-6v-5h-5v-6h5z" /></svg>
  ),
  offices: (p: P) => (
    <svg {...base} {...p}><path d="M8 33V6h16v27M24 14h7v19M4 33h30" /><path d="M12 11h3m2 0h3m-8 5h3m2 0h3m-8 5h3m2 0h3m-8 5h3m2 0h3M27 19h1m-1 5h1m-1 5h1" /></svg>
  ),
  parking: (p: P) => (
    <svg {...base} {...p}><path d="M16.5 5h5l7 24h-19z" /><path d="M13.6 15h10.8M11.5 22h15" /><path d="M5 29h28v4H5z" /></svg>
  ),
};

export function PhoneIcon(p: P) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...p}>
      <path d="M6.6 3.5h3l1.6 4.2-2 1.3a11 11 0 0 0 5.8 5.8l1.3-2 4.2 1.6v3a1.6 1.6 0 0 1-1.7 1.6A16.5 16.5 0 0 1 5 5.2 1.6 1.6 0 0 1 6.6 3.5z" />
    </svg>
  );
}
