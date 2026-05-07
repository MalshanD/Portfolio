import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { PAGES } from "@/data/portfolio";
import { stagger, fadeUp } from "@/animations/variants";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Chapter-grid index. Renders all PAGES (minus Home) as cards. Used as the
// home dock and as a compact end-of-page index on every non-home page.
export function PageGrid({ current = "/", compact = false }) {
  const reduced = useReducedMotion();

  return (
    <section
      className="section-y"
      style={compact ? { paddingTop: 64, paddingBottom: 96 } : undefined}
    >
      <div className="container-px">
        {!compact && (
          <header className="section-head">
            <div className="num">INDEX / 00</div>
            <h2 className="title-xl">
              All <em style={{ fontStyle: "italic", color: "var(--accent)" }}>chapters</em>
            </h2>
          </header>
        )}
        <motion.div
          variants={reduced ? undefined : stagger(0, 0.06)}
          initial={reduced ? undefined : "hidden"}
          whileInView={reduced ? undefined : "show"}
          viewport={{ once: true, amount: 0.15 }}
          style={{
            display: "grid",
            gridTemplateColumns: compact
              ? "repeat(auto-fill, minmax(220px, 1fr))"
              : "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 1,
            background: "var(--line)",
            border: "1px solid var(--line)",
          }}
        >
          {PAGES.filter((p) => p.slug !== "/").map((p) => (
            <motion.div
              key={p.slug}
              variants={reduced ? undefined : fadeUp}
              style={{ background: "var(--bg)" }}
            >
              <Link
                to={p.slug}
                className="lift"
                data-magnet="0.12"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  padding: compact ? "22px" : "32px",
                  minHeight: compact ? 140 : 200,
                  position: "relative",
                  background:
                    current === p.slug ? "var(--bg-2)" : "var(--bg)",
                }}
              >
                <span
                  className="mono"
                  style={{
                    fontSize: 11,
                    color: "var(--muted)",
                    letterSpacing: ".14em",
                  }}
                >
                  {p.no}
                </span>
                <span
                  style={{
                    fontFamily: "var(--serif, Fraunces)",
                    fontWeight: 300,
                    fontSize: compact ? 22 : 30,
                    lineHeight: 1.1,
                    letterSpacing: "-.02em",
                  }}
                >
                  {p.title}
                </span>
                <span
                  style={{
                    marginTop: "auto",
                    color: "var(--accent)",
                    fontFamily: "var(--mono)",
                    fontSize: 12,
                  }}
                >
                  ↗
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
