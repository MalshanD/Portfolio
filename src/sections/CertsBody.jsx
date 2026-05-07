import { motion } from "framer-motion";
import { CERTS } from "@/data/portfolio";
import { stagger, fadeUp } from "@/animations/variants";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Certificate evidence wall. Each card has a paper-stock background, ember
// corner triangle, and lift-on-hover. Placeholder cards are flagged and visually
// muted — when real certificates are added (priority-1 from your rubric), the
// data file is the only thing that needs to change.
export function CertsBody() {
  const reduced = useReducedMotion();
  return (
    <section className="section-y" data-screen-label="06 Certs Body">
      <div className="container-px">
        <motion.div
          variants={reduced ? undefined : stagger(0, 0.06)}
          initial={reduced ? undefined : "hidden"}
          whileInView={reduced ? undefined : "show"}
          viewport={{ once: true, amount: 0.1 }}
          className="certs-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
          }}
        >
          {CERTS.map((c, i) => (
            <motion.div
              key={i}
              variants={reduced ? undefined : fadeUp}
              whileHover={reduced ? undefined : { y: -6 }}
              transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              style={{
                aspectRatio: "4 / 3",
                background: "var(--paper)",
                border: "1px solid var(--line)",
                padding: 24,
                position: "relative",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                overflow: "hidden",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "var(--shadow-md)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "";
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: 36,
                  height: 36,
                  background: "var(--accent)",
                  clipPath: "polygon(100% 0, 0 0, 100% 100%)",
                }}
              />
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <span
                  className="mono"
                  style={{
                    fontSize: 10.5,
                    letterSpacing: ".14em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                  }}
                >
                  {c.cat} · {c.year}
                </span>
                <h4
                  style={{
                    fontFamily: "var(--serif, Fraunces)",
                    fontWeight: 300,
                    fontSize: 26,
                    lineHeight: 1.05,
                    letterSpacing: "-.015em",
                  }}
                >
                  {c.title}
                </h4>
                <span style={{ fontSize: 13, color: "var(--ink-soft)" }}>
                  {c.issuer}
                </span>
              </div>
              {c.placeholder && (
                <div
                  className="mono"
                  style={{
                    fontSize: 10,
                    letterSpacing: ".12em",
                    color: "var(--muted)",
                    borderTop: "1px dashed var(--line-2)",
                    paddingTop: 10,
                  }}
                >
                  // SLOT {String(i + 1).padStart(2, "0")} · drop certificate
                  image / PDF here
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
      <style>{`
        @media (max-width: 820px) {
          .certs-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
