"use client";

import { type CSSProperties, type ReactNode, useCallback, useEffect, useRef, useState } from "react";

const scenes = ["Home", "About", "Services", "Work", "Contact"];
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/** Splits a headline into words that rise one after another. */
function Words({ text, from = 0 }: { text: string; from?: number }) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          <span className="w"><span style={{ "--i": from + i } as CSSProperties}>{word}</span></span>{" "}
        </span>
      ))}
    </>
  );
}

export default function Home() {
  const [now, setNow] = useState(-1);
  const current = useRef(-1);
  const busy = useRef(0);

  const go = useCallback((i: number) => {
    if (i < 0 || i >= scenes.length || i === current.current) return;
    current.current = i;
    busy.current = Date.now() + 900;
    setNow(i);
    history.replaceState(null, "", `#${scenes[i].toLowerCase()}`);
  }, []);

  useEffect(() => {
    const off = new AbortController();
    const opts = { signal: off.signal, passive: true };
    const fromHash = () => Math.max(0, scenes.findIndex((s) => `#${s.toLowerCase()}` === location.hash));
    const step = (d: number) => { if (Date.now() > busy.current) go(current.current + d); };
    let last = 0, x = 0, y = 0;

    window.addEventListener("wheel", (e) => {
      const t = Date.now(), fresh = t - last > 180;
      last = t;
      if (fresh && Math.abs(e.deltaY) > 4) step(Math.sign(e.deltaY));
    }, opts);
    window.addEventListener("touchstart", (e) => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, opts);
    window.addEventListener("touchend", (e) => {
      const dx = x - e.changedTouches[0].clientX, dy = y - e.changedTouches[0].clientY;
      const d = Math.abs(dy) > Math.abs(dx) ? dy : dx;
      if (Math.abs(d) > 45) step(Math.sign(d));
    }, opts);
    window.addEventListener("keydown", (e) => {
      if (["ArrowDown", "ArrowRight", "PageDown"].includes(e.key)) step(1);
      if (["ArrowUp", "ArrowLeft", "PageUp"].includes(e.key)) step(-1);
    }, opts);
    window.addEventListener("pointermove", (e) => {
      document.body.style.setProperty("--px", `${e.clientX}px`);
      document.body.style.setProperty("--py", `${e.clientY}px`);
    }, opts);
    window.addEventListener("hashchange", () => go(fromHash()), opts);
    const frame = requestAnimationFrame(() => go(fromHash()));

    return () => { off.abort(); cancelAnimationFrame(frame); };
  }, [go]);

  const scene = (i: number, children: ReactNode) => (
    <section className={now === i ? "on" : i === now + 1 ? "next" : i < now ? "past" : "far"} style={{ "--o": i - Math.max(now, 0), zIndex: 10 - i } as CSSProperties}
      inert={now !== i} aria-label={scenes[i]}>{children}</section>
  );

  return (
    <>
      <header>
        <b>KHIZAR</b>
        <nav aria-label="Main">
          {scenes.map((s, i) => (
            <a key={s} href={`#${s.toLowerCase()}`} aria-current={now === i ? "page" : undefined}
              onClick={(e) => { e.preventDefault(); go(i); }}>{s}</a>
          ))}
        </nav>
      </header>
      <div className="lamp" aria-hidden="true" />
      <main>
        {now >= 0 && <div key={now} className="beam" aria-hidden="true" />}
        {scene(0, <>
          <h1 className="l"><strong><Words text="Design that feels." /></strong><Words text="Code that performs." from={3} /></h1>
          <p style={delay(0.15)}>I’m Khizar Hayat, a full-stack developer from Pakistan. Swipe up to explore.</p>
        </>)}
        {scene(1, <>
          <h2 className="l"><strong><Words text="One developer," /></strong></h2>
          <h2 className="r" style={delay(0.1)}><Words text="the whole product." from={2} /></h2>
          <p style={delay(0.3)}>I design, build and maintain my own projects, from the first screen to the database.</p>
        </>)}
        {scene(2, <>
          <h2><strong><Words text="What I build" /></strong></h2>
          <div className="cards" style={delay(0.2)}>
            <div><h3>Web apps</h3><p>React, Node.js, Express and MongoDB.</p></div>
            <div><h3>Interfaces</h3><p>Responsive screens with Vite and Tailwind.</p></div>
            <div><h3>Marketplaces</h3><p>Platforms connecting people and services.</p></div>
          </div>
        </>)}
        {scene(3, <>
          <h2 className="r"><strong><Words text="FixItNow" /></strong><Words text="Home services, online." from={1} /></h2>
          <p className="r" style={delay(0.15)}>A marketplace for home services, built for Pakistan. I own and develop it.</p>
        </>)}
        {scene(4, <>
          <h2><strong><Words text="Have an idea?" /></strong><Words text="Let’s build it." from={3} /></h2>
          <a className="btn" style={delay(0.2)} href="mailto:khizarusestate@gmail.com">Email me</a>
        </>)}
      </main>
      <footer aria-hidden="true">{scenes.map((s, i) => <i key={s} className={now === i ? "on" : ""} />)}</footer>
    </>
  );
}
