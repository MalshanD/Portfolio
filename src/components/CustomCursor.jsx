import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Two-layer cursor: a small ember dot + a larger ink ring that morphs on hover.
// Uses mix-blend-mode: difference so it inverts over both cream and dark sections.
export function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (window.matchMedia("(max-width: 820px)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let raf = 0;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      // Dot follows pointer instantly (1:1).
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    };

    const tick = () => {
      // Ring lerps for a soft, weighted feel.
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    };

    // Hover-state hooks for any element matching these selectors.
    const interactiveSel = "a, button, [data-magnet], [data-cursor='hover']";
    const textSel = "[data-cursor='text']";
    const enterHover = () => document.body.classList.add("cursor-hover");
    const leaveHover = () => document.body.classList.remove("cursor-hover");
    const enterText = () => document.body.classList.add("cursor-text");
    const leaveText = () => document.body.classList.remove("cursor-text");

    const wireHovers = () => {
      document.querySelectorAll(interactiveSel).forEach((el) => {
        el.addEventListener("pointerenter", enterHover);
        el.addEventListener("pointerleave", leaveHover);
      });
      document.querySelectorAll(textSel).forEach((el) => {
        el.addEventListener("pointerenter", enterText);
        el.addEventListener("pointerleave", leaveText);
      });
    };
    // Re-wire after each route change. Simple MutationObserver covers this.
    const observer = new MutationObserver(wireHovers);
    observer.observe(document.body, { childList: true, subtree: true });
    wireHovers();

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
    </>
  );
}
