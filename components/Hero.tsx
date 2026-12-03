"use client";

// The homepage scroll hero, ported from prototype/hero.html (finish review: ship).
// Scroll scrubs the Higgsfield clip; the services strip slides in on the floor.
import { useEffect, useRef } from "react";
import { SERVICES } from "@/content/site";
import { icons } from "@/components/icons";

// media/hero/final/clip.json
const CLIP = { duration: 6.9583, edgeStart: 0.8009, edgeEnd: 0.5306, w: 1920, h: 1080 };
const A = 2.4;
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));

export default function Hero() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current!;
    const doc = document.documentElement;
    const $ = <T extends Element>(s: string) => track.querySelector(s) as T;
    const scene = $<HTMLElement>(".scene");
    const video = $<HTMLVideoElement>(".clip");
    const giant = $<HTMLElement>(".giant");
    const strip = $<HTMLElement>(".strip");
    const open = $<HTMLElement>(".open");
    const mph = $<HTMLElement>("#mph");
    const lead = $<HTMLElement>("#services");
    const cards = [...track.querySelectorAll<HTMLElement>(".card")];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");

    let vw = 0, vh = 0, narrow = false, stripW = 0, lettersW = 0, B = 1;
    let cardOff: number[] = [];

    if (reduce.matches) {
      video.poster = "/media/hero/hero-final.jpg";
      doc.style.setProperty("--ph", "1");
      scene.dataset.ph = "1";
    } else {
      video.src = innerWidth <= 900 ? video.dataset.srcSd! : video.dataset.srcHd!;
      video.load();
    }

    function layout() {
      vw = innerWidth; vh = innerHeight;
      narrow = vw < 768 || vw <= vh;
      let w: number, h: number, left: number, top: number;
      if (narrow) {
        // frame x 0.14-0.83 on screen: the whole valet and podium at load, the whole car at settle
        w = vw * 1.45; h = (w * CLIP.h) / CLIP.w;
        left = -0.14 * w;
        top = 0.36 * vh - CLIP.edgeEnd * h;
      } else {
        const s = Math.max(vw / CLIP.w, vh / CLIP.h);
        w = CLIP.w * s; h = CLIP.h * s;
        left = (vw - w) / 2; top = (vh - h) / 2;
      }
      if (!reduce.matches) Object.assign(video.style, { width: w + "px", height: h + "px", left: left + "px", top: top + "px" });
      doc.style.setProperty("--edge0-px", top + CLIP.edgeStart * h + "px");
      doc.style.setProperty("--edge-px", top + CLIP.edgeEnd * h + "px");
      if (reduce.matches) { track.style.height = ""; return; }
      stripW = strip.scrollWidth;
      lettersW = giant.scrollWidth;
      cardOff = cards.map((c) => (c.closest("li") as HTMLElement).offsetLeft + strip.offsetLeft);
      B = ((stripW + 0.45 * vw) / vw) * 1.1;
      track.style.height = (1 + A + B) * vh + "px";
    }

    let cur = 0, target = 0, seeking = false, lastY = scrollY, lastT = performance.now(), speed = 0, ph = 0, raf = 0;
    const onSeeked = () => { seeking = false; };
    video.addEventListener("seeked", onSeeked);

    function seek() {
      if (!video.duration || seeking) return;
      if (Math.abs(video.currentTime - cur) > 1 / 60) { seeking = true; video.currentTime = cur; }
    }

    function render(y: number) {
      const q = clamp(y / (A * vh));
      const dur = video.duration || CLIP.duration;
      target = q * (dur - 1 / 48);
      // wide: the copy sits in the studio and leaves (q 0-0.12) before the arriving car reaches it.
      // narrow: the copy sits on the black floor, clear of the car, so it holds until the settle pill takes over.
      const o = narrow ? clamp((q - 0.8) / 0.12) : clamp(q / 0.12);
      open.style.opacity = String(1 - o);
      open.style.transform = `translate3d(0,${-40 * o}px,0)`;
      open.style.visibility = o >= 1 ? "hidden" : "visible";
      const nph = q >= 0.94 ? 1 : 0;
      if (nph !== ph) { ph = nph; doc.style.setProperty("--ph", String(ph)); scene.dataset.ph = String(ph); }
      const r = clamp((y - A * vh) / (B * vh));
      const sx = vw - r * (stripW + 0.45 * vw);
      strip.style.transform = `translate3d(${sx}px,0,0)`;
      const gx = vw - r * (lettersW + vw);
      giant.style.transform = `translate3d(${gx}px,0,0)`;
      giant.style.visibility = gx < vw - 1 && gx + lettersW > 0 ? "visible" : "hidden";
      for (let i = 0; i < cards.length; i++) {
        const left = sx + cardOff[i];
        const s = clamp((0.98 - left / vw) / 0.3, -0.4, 1.6);
        cards[i].style.setProperty("--s", (s * 100).toFixed(1) + "%");
        cards[i].style.setProperty("--io", clamp((s + 0.4) / 1.0).toFixed(3));
      }
      mph.textContent = String(Math.min(99, Math.round(speed / 32))).padStart(2, "0");
    }

    function frame(t: number) {
      const y = scrollY, dt = Math.max(1, t - lastT);
      const inst = (Math.abs(y - lastY) / dt) * 1000;
      speed += (inst - speed) * 0.12;
      lastY = y; lastT = t;
      render(y);
      cur += (target - cur) * 0.2;
      seek();
      raf = requestAnimationFrame(frame);
    }

    // jumping to #services scrubs to the strip's lead instead of letting the browser scroll the scene
    const links = [...document.querySelectorAll<HTMLAnchorElement>('a[href="#services"]')];
    const onServices = (e: Event) => {
      e.preventDefault();
      if (!reduce.matches) {
        const r = clamp((0.92 * vw) / (stripW + 0.45 * vw));
        scrollTo({ top: A * vh + r * B * vh, behavior: "instant" });
      } else lead.scrollIntoView();
      lead.focus({ preventScroll: true });
      scene.scrollLeft = 0;
    };
    links.forEach((a) => a.addEventListener("click", onServices));

    // keep a focused card in view: jump scroll so the strip brings it on screen
    const onFocus = (i: number) => () => {
      if (reduce.matches) return;
      const r = clamp((vw + cardOff[i] - 0.2 * vw) / (stripW + 0.45 * vw));
      scrollTo({ top: A * vh + r * B * vh, behavior: "instant" });
      scene.scrollLeft = 0;
    };
    const focusers = cards.map((c, i) => { const f = onFocus(i); c.addEventListener("focus", f); return f; });

    const onResize = () => { layout(); if (!reduce.matches) render(scrollY); };
    layout();
    if (!reduce.matches) { render(scrollY); raf = requestAnimationFrame(frame); }
    addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);
    const onReduce = () => location.reload();
    reduce.addEventListener("change", onReduce);

    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", onResize);
      reduce.removeEventListener("change", onReduce);
      video.removeEventListener("seeked", onSeeked);
      links.forEach((a) => a.removeEventListener("click", onServices));
      cards.forEach((c, i) => c.removeEventListener("focus", focusers[i]));
      track.style.height = "";
    };
  }, []);

  return (
    <div className="track" id="top" ref={trackRef}>
      <section className="scene" data-ph="0" aria-labelledby="hero-title">
        <video
          className="clip"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          poster="/media/hero/hero-poster.jpg"
          data-src-hd="/media/hero/hero-1080.mp4"
          data-src-sd="/media/hero/hero-720.mp4"
        />
        <p className="giant" aria-hidden="true">WHAT WE DO</p>

        <div className="open">
          <h1 id="hero-title">First impressions start at the curb.</h1>
          <p className="facts">
            <span>Valet and parking operations</span> · <span>Northern California</span> · <span>Since 2003</span>
          </p>
          <div className="btns">
            <a className="btn btn-red" href="#quote">Get an event quote</a>
            <a className="btn btn-line" href="#services">Valet for your business</a>
          </div>
        </div>

        <div className="speed" aria-hidden="true">
          <b><span id="mph">00</span> MPH</b>
          <span>Run fast, drive slowly.</span>
        </div>

        <div className="band">
          <div className="strip">
            <div className="lead" id="services" tabIndex={-1}>
              <h2>
                <span className="sr-only">What brings you here? </span>
                One team.<br />Our own employees.<br /><em>Since 2003.</em>
              </h2>
              <div className="copy">
                <p>We run the front door for hotels, restaurants, hospitals and office buildings, and we park the cars at weddings, galas and private parties.</p>
                <p>Most of our work is running valet for hotels, every day of the year. Events are how most people first find us. Pick the one that fits.</p>
              </div>
            </div>
            <ul className="cards">
              {SERVICES.map((s) => {
                const Icon = icons[s.key];
                return (
                  <li key={s.key}>
                    <a className="card" href={s.href}>
                      <Icon />
                      <h3 className="sweep">{s.title}</h3>
                      <p className="tag">{s.tag}</p>
                      <p className="sweep">{s.body}</p>
                      <span className="go sweep">{s.link} →</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <a className="quote" href="#quote">Get a quote</a>
        </div>
      </section>
    </div>
  );
}
