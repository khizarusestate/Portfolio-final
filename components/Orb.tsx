"use client";

import { useEffect, useRef } from "react";

/** Speckled peach sphere, painted once (no animation loop). */
export default function Orb() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const S = 900, c = S / 2, R = 410;
    let seed = 7;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const edge = (a: number) =>
      R * (1 + 0.008 * Math.sin(a * 5 + 1) + 0.006 * Math.sin(a * 11) + 0.003 * Math.sin(a * 29));

    ctx.clearRect(0, 0, S, S);
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i <= 360; i++) {
      const a = (i / 360) * Math.PI * 2;
      ctx.lineTo(c + Math.cos(a) * edge(a), c + Math.sin(a) * edge(a));
    }
    ctx.clip();

    const body = ctx.createRadialGradient(c - 20, c + 20, 0, c, c, R);
    body.addColorStop(0, "#f8bd80");
    body.addColorStop(0.45, "#f6d2ac");
    body.addColorStop(0.8, "#f1e2d5");
    body.addColorStop(1, "#fbf8f5");
    ctx.fillStyle = body;
    ctx.fillRect(0, 0, S, S);

    const light = ctx.createRadialGradient(c + 20, c - R, 0, c + 20, c - R, R * 1.25);
    light.addColorStop(0, "rgba(255,255,255,.95)");
    light.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = light;
    ctx.fillRect(0, 0, S, S);

    // soft surface lumps
    for (let i = 0; i < 90; i++) {
      const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * R;
      const x = c + Math.cos(a) * d, y = c + Math.sin(a) * d, r = 25 + rand() * 70;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, rand() > 0.5 ? "rgba(255,255,255,.2)" : "rgba(226,160,110,.12)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }

    // frost grain, denser toward the rim
    for (let i = 0; i < 9000; i++) {
      const a = rand() * Math.PI * 2, d = Math.pow(rand(), 0.38) * R;
      ctx.fillStyle = `rgba(255,255,255,${0.25 + rand() * 0.7})`;
      ctx.beginPath();
      ctx.arc(c + Math.cos(a) * d, c + Math.sin(a) * d, 0.5 + Math.pow(rand(), 4) * 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }, []);

  return <canvas ref={ref} width={900} height={900} className="orb" aria-hidden="true" />;
}
