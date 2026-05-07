import { useEffect, useRef } from "react";

// Magnetic hover — element follows pointer with a damped strength factor.
// `strength` ~ 0.15–0.35 is the editorial range. 0 disables.
// Returns a ref to attach to the target element.
export function useMagnetic(strength = 0.25) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || strength === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(max-width: 820px)").matches) return;

    let frame = 0;
    let tx = 0;
    let ty = 0;

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      tx = dx * strength;
      ty = dy * strength;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      el.style.transition = "transform .45s cubic-bezier(.2,.8,.2,1)";
      el.style.transform = "translate3d(0,0,0)";
      // strip the transition after it lands so following moves are crisp
      setTimeout(() => (el.style.transition = ""), 460);
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [strength]);
  return ref;
}
