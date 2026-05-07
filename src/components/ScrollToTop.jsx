import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useMagnetic } from "@/hooks/useMagnetic";

// Scroll-to-top FAB. Appears after 600px of scroll. Also resets scroll on route
// change — necessary for SPA UX (BrowserRouter doesn't do this on its own).
export function ScrollToTop() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  const ref = useMagnetic(0.3);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;
  return (
    <button
      ref={ref}
      type="button"
      aria-label="Scroll to top"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="print-hide"
      style={{
        position: "fixed",
        right: 24,
        bottom: 24,
        zIndex: 40,
        width: 56,
        height: 56,
        borderRadius: "50%",
        border: "1px solid var(--ink)",
        background: "var(--bg)",
        color: "var(--ink)",
        display: "grid",
        placeItems: "center",
        fontFamily: "var(--mono)",
        fontSize: 18,
        boxShadow: "var(--shadow-md)",
      }}
    >
      ↑
    </button>
  );
}
