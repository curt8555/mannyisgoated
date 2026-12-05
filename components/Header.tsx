"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import { nav, site } from "@/content/site";
import { getLenis } from "./Motion";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      setPastHero(window.scrollY > window.innerHeight * 0.75);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close on route change.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      const first = menuRef.current?.querySelector<HTMLElement>("a,button");
      first?.focus();
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setOpen(false);
          toggleRef.current?.focus();
        }
        if (e.key === "Tab" && menuRef.current) {
          const f = Array.from(menuRef.current.querySelectorAll<HTMLElement>("a,button"));
          const all = [toggleRef.current!, ...f];
          const i = all.indexOf(document.activeElement as HTMLElement);
          if (e.shiftKey && i <= 0) {
            e.preventDefault();
            all[all.length - 1].focus();
          } else if (!e.shiftKey && i === all.length - 1) {
            e.preventDefault();
            all[0].focus();
          }
        }
      };
      window.addEventListener("keydown", onKey);
      return () => {
        window.removeEventListener("keydown", onKey);
        lenis?.start();
        document.body.style.overflow = "";
      };
    }
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const solid = scrolled || open;

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ivory focus:px-4 focus:py-3 focus:text-midnight">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-700 ease-out-expo ${
          solid ? "border-b border-white/8 bg-midnight/88 backdrop-blur-md" : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className={`wrap flex items-center justify-between gap-6 transition-[height] duration-700 ease-out-expo ${scrolled ? "h-16" : "h-20 lg:h-24"}`}>
          <Link href="/" aria-label="USA Valet Parking, home" className="relative z-10 h-11 shrink-0 lg:h-12">
            <Logo className="h-full" />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8 xl:gap-10">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    aria-current={isActive(n.href) ? "page" : undefined}
                    className="group relative py-2 text-[0.8125rem] tracking-wide text-ivory/80 transition-colors hover:text-ivory aria-[current=page]:text-ivory"
                  >
                    {n.label}
                    <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-ivory/70 transition-transform duration-500 ease-out-expo group-hover:scale-x-100 group-aria-[current=page]:scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a href={site.phone.href} className="hidden text-[0.8125rem] tracking-wide text-ivory/80 transition-colors hover:text-ivory xl:block">
              {site.phone.display}
            </a>
            <Link href="/quote" className="btn btn-primary hidden min-h-11 px-5 sm:inline-flex">
              Request a Quote
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="relative z-10 -mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-3 w-6">
                <span className={`absolute left-0 block h-px w-6 bg-ivory transition-transform duration-500 ease-out-expo ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 block h-px bg-ivory transition-all duration-500 ease-out-expo ${open ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        hidden={!open}
        className="fixed inset-0 z-40 flex flex-col bg-midnight pt-24 lg:hidden"
      >
        <nav aria-label="Mobile" className="wrap flex-1 overflow-y-auto">
          <ul className="border-t border-white/10">
            {nav.map((n, i) => (
              <li key={n.href} className="border-b border-white/10" style={{ animation: open ? `fade-up 0.8s var(--ease-out-expo) ${0.05 + i * 0.05}s both` : undefined }}>
                <Link href={n.href} aria-current={isActive(n.href) ? "page" : undefined} className="flex items-baseline justify-between py-4 aria-[current=page]:text-silver">
                  <span className="font-display text-[2.4rem] leading-none tracking-tight">{n.label}</span>
                  <span className="numeral text-steel">{String(i + 1).padStart(2, "0")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="wrap grid grid-cols-2 gap-3 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6">
          <a href={site.phone.href} className="btn btn-ghost">
            Call
          </a>
          <Link href="/quote" className="btn btn-primary">
            Get a Quote
          </Link>
          <p className="col-span-2 mt-2 text-sm text-silver">
            {site.address.street}, {site.address.city}, {site.address.region} {site.address.postalCode}
          </p>
        </div>
      </div>

      {/* Mobile action bar */}
      <div
        className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-white/10 bg-midnight/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md transition-transform duration-700 ease-out-expo md:hidden ${
          pastHero && !open && pathname !== "/quote" ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <a href={site.phone.href} className="flex h-14 items-center justify-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.18em]" tabIndex={pastHero ? 0 : -1}>
          <PhoneIcon /> Call
        </a>
        <Link href="/quote" className="flex h-14 items-center justify-center bg-ivory text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-midnight" tabIndex={pastHero ? 0 : -1}>
          Request a Quote
        </Link>
      </div>
    </>
  );
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M5 3h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 7.1 7.1l1.4-2.3L21 15.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" />
    </svg>
  );
}
