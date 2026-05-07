import { useEffect, useRef, useState } from "react";

// Throttled (rAF) mouse position. Returns { x, y }.
// Use the ref version for hot paths (cursor, parallax) — avoids re-renders.
export function useMousePosition() {
  const [pos, setPos] = useState({ x: -9999, y: -9999 });
  useEffect(() => {
    let frame = 0;
    const onMove = (e) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setPos({ x: e.clientX, y: e.clientY }));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
  return pos;
}

// Ref version for components that animate every frame without re-rendering React.
export function useMousePositionRef() {
  const ref = useRef({ x: -9999, y: -9999 });
  useEffect(() => {
    const onMove = (e) => {
      ref.current.x = e.clientX;
      ref.current.y = e.clientY;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return ref;
}
