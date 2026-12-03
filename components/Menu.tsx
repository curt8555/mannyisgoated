"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Badge, Wordmark } from "@/components/Logo";
import { ADDRESS, PAGES, PHONE, PHONE_HREF } from "@/content/site";
import type { Cta } from "@/components/Nav";

/** Full-screen menu: every page, the phone and the address. Focus is trapped while it is open. */
export default function Menu({ cta }: { cta: Cta }) {
  const [open, setOpen] = useState(false);
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const path = usePathname();

  // close on navigation: compare against the path the menu last saw, during render
  const [seenPath, setSeenPath] = useState(path);
  if (path !== seenPath) { setSeenPath(path); setOpen(false); }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeBtn.current?.focus({ preventScroll: true });
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); openBtn.current?.focus({ preventScroll: true }); }
      if (e.key === "Tab" && panel.current) {
        const f = [...panel.current.querySelectorAll<HTMLElement>("a,button")];
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1)?.focus(); }
        else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => { setOpen(false); openBtn.current?.focus({ preventScroll: true }); };

  return (
    <>
      <button ref={openBtn} type="button" className="menu-open" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
        Menu <span aria-hidden="true">→</span>
      </button>
      <div ref={panel} className="menu" id="menu" data-open={open} role="dialog" aria-modal="true" aria-label="Menu" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }}>
        <div className="menu-top">
          <Link className="brand" href="/" aria-label="USA Valet Parking, home">
            <Badge className="badge" />
            <Wordmark className="word" />
          </Link>
          <button ref={closeBtn} type="button" className="menu-close" onClick={close}>Close</button>
        </div>
        <nav aria-label="Site">
          <ul>
            <li><Link href="/">Home</Link></li>
            {PAGES.map((p) => <li key={p.href}><Link href={p.href}>{p.label}</Link></li>)}
          </ul>
        </nav>
        <div className="meta">
          <a href={PHONE_HREF}>{PHONE}</a>
          <span>{ADDRESS.join(", ")}</span>
          <a href={cta.href}>{cta.label}</a>
        </div>
      </div>
    </>
  );
}
