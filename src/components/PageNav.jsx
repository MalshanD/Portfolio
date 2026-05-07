import { Link } from "react-router-dom";
import { PAGES } from "@/data/portfolio";

// Prev / next page navigator that appears on every non-home page.
export function PageNav({ current }) {
  const idx = PAGES.findIndex((p) => p.slug === current);
  const prev = PAGES[idx - 1];
  const next = PAGES[idx + 1];

  return (
    <nav
      className="print-hide border-t"
      style={{ borderColor: "var(--line)", padding: "48px 0" }}
      aria-label="Page navigation"
    >
      <div className="container-px">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 24,
            alignItems: "center",
          }}
        >
          <Link
            to={prev ? prev.slug : "#"}
            className="lift"
            style={{
              opacity: prev ? 1 : 0.35,
              pointerEvents: prev ? "auto" : "none",
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            <span
              className="mono"
              style={{
                fontSize: 11,
                color: "var(--muted)",
                letterSpacing: ".14em",
                textTransform: "uppercase",
              }}
            >
              ← Previous
            </span>
            <span
              className="font-serif"
              style={{
                fontSize: 24,
                fontWeight: 300,
                fontFamily: "var(--serif, Fraunces)",
              }}
            >
              {prev ? `${prev.no} · ${prev.title}` : "—"}
            </span>
          </Link>
          <Link
            to={next ? next.slug : "#"}
            className="lift"
            style={{
              opacity: next ? 1 : 0.35,
              pointerEvents: next ? "auto" : "none",
              display: "flex",
              flexDirection: "column",
              gap: 6,
              textAlign: "right",
            }}
          >
            <span
              className="mono"
              style={{
                fontSize: 11,
                color: "var(--muted)",
                letterSpacing: ".14em",
                textTransform: "uppercase",
              }}
            >
              Next →
            </span>
            <span
              style={{
                fontSize: 24,
                fontWeight: 300,
                fontFamily: "var(--serif, Fraunces)",
              }}
            >
              {next ? `${next.no} · ${next.title}` : "—"}
            </span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
