import Link from "next/link";
import { ADDRESS, PAGES, PHONE, PHONE_HREF } from "@/content/site";

export default function Footer() {
  return (
    <footer className="foot-wrap wrap">
      <div className="foot-top">
        <p className="small">Based in Sacramento. Working all of Northern California.</p>
        <ul className="foot-nav" aria-label="All pages">
          {PAGES.map((p) => <li key={p.href}><Link href={p.href}>{p.label}</Link></li>)}
        </ul>
      </div>
      <div className="foot">
        <address>{ADDRESS[0]}<br />{ADDRESS[1]}</address>
        <div><a href={PHONE_HREF}>{PHONE}</a><br />Serving all of Northern California</div>
        <div>© 2026 USA Valet Parking, LLC</div>
      </div>
    </footer>
  );
}
