import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { formUrl, PHONE, PHONE_HREF } from "@/content/site";

/** The page's claim: a Higgsfield studio still, then the H1 on that still's own black floor. */
export function PageHead({
  image, alt, floor, focusX = "78%", anchor = "right", h1, lede, children, proof,
}: {
  image: StaticImageData; alt: string; floor: number; focusX?: string; anchor?: "left" | "right";
  h1: string; lede: string; children?: ReactNode; proof?: { label: string; items: string[] };
}) {
  return (
    <header className="phead pg" style={{ ["--fl" as string]: String(floor), ["--fx" as string]: focusX, ["--ax" as string]: anchor === "left" ? "0%" : "100%" }}>
      <div className="phead-img">
        <Image src={image} alt={alt} priority sizes="100vw" placeholder="empty" />
      </div>
      <div className="phead-floor">
        <div className="phead-copy wrap">
          <h1 id="page-title">{h1}</h1>
          <p className="lede">{lede}</p>
          {children && <div className="btns">{children}</div>}
          {proof && (
            <div className="proof">
              <p className="rlabel">{proof.label}</p>
              <ul>{proof.items.map((c) => <li key={c}>{c}</li>)}</ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

/** Sticky page index under the head: the page's name, its sections, one action. */
export function SubNav({ name, short, links, cta }: { name: string; short?: string; links: { href: string; label: string }[]; cta: { href: string; label: string } }) {
  return (
    <nav className="subnav pg" aria-label={`${name}: on this page`}>
      <div className="subnav-in wrap">
        <span className="subnav-name">{short ? <><span className="subnav-long">{name}</span><span className="subnav-short">{short}</span></> : name}</span>
        <ul>{links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
        <a className="pill" href={cta.href}>{cta.label}</a>
      </div>
    </nav>
  );
}

/** A JotForm form framed in the system, with a plain link in case the frame cannot load. */
export function FormSection({
  id, h2, children, formId, formTitle, linkLabel, tone = "w", aside,
}: {
  id: string; h2: string; children: ReactNode; formId: string; formTitle: string;
  linkLabel: string; tone?: "w" | "b"; aside?: ReactNode;
}) {
  return (
    <section className={`sec pg ${tone}`} id={id} aria-labelledby={`${id}-title`} tabIndex={-1}>
      <div className="wrap qform">
        <div className="qside">
          <h2 className="h2 after-h2" id={`${id}-title`}>{h2}</h2>
          <div className="lede">{children}</div>
          <p className="body">
            <a className="ulink" href={formUrl(formId)} target="_blank" rel="noopener">{linkLabel}</a>
            {" "}or call <a className="ulink" href={PHONE_HREF}>{PHONE}</a>
          </p>
          {aside}
        </div>
        <div className="qframe">
          <iframe title={formTitle} src={formUrl(formId)} loading="lazy" />
        </div>
      </div>
    </section>
  );
}

export function Photo({ src, alt, caption }: { src: StaticImageData; alt: string; caption?: string }) {
  return (
    <figure className="photo">
      <Image src={src} alt={alt} sizes="(max-width: 900px) 100vw, 50vw" />
      {caption && <figcaption className="small">{caption}</figcaption>}
    </figure>
  );
}
