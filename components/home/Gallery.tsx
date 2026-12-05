"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Pic from "../Pic";
import { Index, Lines } from "../ui";
import { img, type Img } from "@/content/site";

type Item = { image: Img; caption: string; span: string; aspect: string };

// Varied proportions on a 12-column editorial grid.
const items: Item[] = [
  { image: img.arrival, caption: "Arrival line, downtown restaurant", span: "md:col-span-8", aspect: "aspect-[3/2]" },
  { image: img.ticket, caption: "Claim ticket in hand", span: "md:col-span-4 md:mt-32", aspect: "aspect-[4/5]" },
  { image: img.lamps, caption: "Lamps above the stand", span: "md:col-span-5 md:col-start-2", aspect: "aspect-[16/9]" },
  { image: img.team, caption: "The team", span: "md:col-span-6 md:mt-20", aspect: "aspect-[3/2]" },
  { image: img.traffic, caption: "Event lot, guiding the next car", span: "md:col-span-5 md:mt-12", aspect: "aspect-[4/5]" },
  { image: img.street, caption: "Doors held, engines off", span: "md:col-span-6 md:col-start-7 md:mt-40", aspect: "aspect-[5/4]" },
];

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  const show = (i: number, el: HTMLButtonElement) => {
    lastTrigger.current = el;
    setOpen(i);
  };
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((o) => (o === null ? o : (o + d + items.length) % items.length)), []);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (open !== null && !dlg.open) dlg.showModal();
    if (open === null && dlg.open) {
      dlg.close();
      lastTrigger.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  return (
    <section aria-labelledby="gallery-title" className="relative bg-midnight">
      <div className="wrap py-24 md:py-32 lg:py-44">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Index n="05" className="text-silver">
              In the Field
            </Index>
            <Lines as="h2" id="gallery-title" className="display-lg mt-8" lines={["The curb is", <em key="e" className="text-silver">our stage.</em>]} />
          </div>
          <p className="max-w-md text-ivory/70 lg:col-span-4 lg:col-start-9" data-reveal>
            USA Valet Parking attendants at work, photographed on the job. Select any image to view it full screen.
          </p>
        </div>

        <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-10 md:mt-24 md:grid-cols-12 md:gap-x-8 md:gap-y-16">
          {items.map((it, i) => (
            <li key={it.caption} className={`${i === 0 || i === 3 || i === 5 ? "col-span-2" : "col-span-1"} ${it.span}`}>
              <figure>
                <button
                  type="button"
                  onClick={(e) => show(i, e.currentTarget)}
                  className="group relative block w-full cursor-zoom-in overflow-hidden"
                  aria-label={`View larger: ${it.caption}`}
                  data-reveal="mask"
                >
                  <Pic
                    image={it.image}
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className={`block ${it.aspect}`}
                    imgClassName="h-full w-full object-cover transition-transform duration-[1400ms] ease-out-expo group-hover:scale-[1.04]"
                  />
                  <span className="absolute inset-0 bg-midnight/0 transition-colors duration-700 group-hover:bg-midnight/15" />
                </button>
                <figcaption className="mt-3 flex items-baseline gap-3 text-sm text-ivory/60">
                  <span className="numeral text-steel">{String(i + 1).padStart(2, "0")}</span>
                  {it.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label="Image viewer"
        className="m-0 h-full max-h-none w-full max-w-none bg-midnight/96 p-0 text-ivory backdrop:bg-black/80"
      >
        {open !== null && (
          <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="wrap flex h-16 shrink-0 items-center justify-between">
              <p className="numeral text-silver" aria-live="polite">
                {String(open + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")} — {items[open].caption}
              </p>
              <button type="button" onClick={close} className="label -mr-3 min-h-11 px-3 hover:text-silver" autoFocus>
                Close ✕
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 md:px-20" onClick={(e) => e.target === e.currentTarget && close()}>
              <Pic image={items[open].image} sizes="100vw" className="contents" imgClassName="max-h-full w-auto max-w-full object-contain" />
              <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 bg-midnight/60 hover:bg-ivory hover:text-midnight md:left-6">
                ←
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next image" className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 bg-midnight/60 hover:bg-ivory hover:text-midnight md:right-6">
                →
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
