import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Performance-tight constellation. Single layer (was 3 in the original) — same
// look at half the cost. Particles drift, link to neighbours within `linkDist`,
// and gently parallax with the mouse. GPU work is canvas-only.
export function ConstellationCanvas() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = document.getElementById("bg-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let W = 0;
    let H = 0;
    let raf = 0;
    let particles = [];
    let mouse = { x: -9999, y: -9999 };
    let scrollV = 0;
    let lastScroll = window.scrollY;

    const rand = (a, b) => a + Math.random() * (b - a);

    const seed = () => {
      // ~ 1 particle per 18,000 device-px²; capped so tiny screens don't drown.
      const target = Math.min(110, Math.max(40, Math.floor((W * H) / (18000 * dpr))));
      particles = new Array(target).fill(0).map(() => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: rand(-0.25, 0.25) * dpr,
        vy: rand(-0.25, 0.25) * dpr,
        r: rand(1.0, 2.2) * dpr,
        ph: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      W = canvas.width = innerWidth * dpr;
      H = canvas.height = innerHeight * dpr;
      canvas.style.width = innerWidth + "px";
      canvas.style.height = innerHeight + "px";
      seed();
    };

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      const ink = (cs.getPropertyValue("--ink") || "#0a0a0a").trim();
      const accent = (cs.getPropertyValue("--accent") || "#ff5722").trim();
      return { ink, accent };
    };
    const hexToRgb = (h) => {
      let c = h.replace("#", "").trim();
      if (c.length === 3) c = c.split("").map((x) => x + x).join("");
      const n = parseInt(c, 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    };

    const onMouse = (e) => {
      mouse.x = e.clientX * dpr;
      mouse.y = e.clientY * dpr;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    const onScroll = () => {
      const y = window.scrollY;
      scrollV = scrollV * 0.7 + (y - lastScroll) * 0.3;
      lastScroll = y;
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const { ink, accent } = readColors();
      const [ir, ig, ib] = hexToRgb(ink);
      const [ar, ag, ab] = hexToRgb(accent);
      const linkDist = 140 * dpr;
      const linkSq = linkDist * linkDist;

      // particle update + draw
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.ph += 0.01;
        // mouse repel (gentle)
        const mdx = p.x - mouse.x;
        const mdy = p.y - mouse.y;
        const md2 = mdx * mdx + mdy * mdy;
        if (md2 < (140 * dpr) * (140 * dpr) && md2 > 0) {
          const f = (140 * dpr - Math.sqrt(md2)) / (140 * dpr);
          p.vx += (mdx / Math.sqrt(md2)) * f * 0.06;
          p.vy += (mdy / Math.sqrt(md2)) * f * 0.06;
        }
        p.x += p.vx + Math.sin(p.ph) * 0.05;
        p.y += p.vy + Math.cos(p.ph) * 0.05 + scrollV * 0.002 * dpr;
        // wrap
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
        if (p.y < -10) p.y = H + 10;
        if (p.y > H + 10) p.y = -10;
        // damp
        p.vx *= 0.98;
        p.vy *= 0.98;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${ir},${ig},${ib},.55)`;
        ctx.fill();
      }
      // links
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < linkSq) {
            const t = 1 - d2 / linkSq;
            // Mouse-near links shift to ember.
            const near =
              mouse.x > -9000 &&
              Math.abs((a.x + b.x) / 2 - mouse.x) < 200 * dpr &&
              Math.abs((a.y + b.y) / 2 - mouse.y) < 200 * dpr;
            const r = near ? ar : ir;
            const g = near ? ag : ig;
            const bl = near ? ab : ib;
            ctx.strokeStyle = `rgba(${r},${g},${bl},${t * 0.35})`;
            ctx.lineWidth = 0.5 * dpr;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      // velocity decay
      scrollV *= 0.92;
      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMouse, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMouse);
      window.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduced]);

  // The canvas element itself lives in index.html (rendered before #root) so
  // it's painted on first frame with no React jank. This component owns logic.
  return null;
}
