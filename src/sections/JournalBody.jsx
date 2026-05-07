import { motion } from "framer-motion";
import { REFLECTIONS } from "@/data/portfolio";
import { stagger, fadeUp } from "@/animations/variants";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Six Gibbs reflections in a 2-column grid. Each card is a structured dl
// (Description / Feelings / Learning / Action) — that's the whole point.
export function JournalBody() {
  const reduced = useReducedMotion();
  return (
    <section className="section-y" data-screen-label="02 Journal Body">
      <div className="container-px">
        <motion.div
          variants={reduced ? undefined : stagger(0, 0.06)}
          initial={reduced ? undefined : "hidden"}
          whileInView={reduced ? undefined : "show"}
          viewport={{ once: true, amount: 0.1 }}
          className="journal-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 1,
            background: "var(--line)",
            border: "1px solid var(--line)",
          }}
        >
          {REFLECTIONS.map((r) => (
            <motion.article
              key={r.n}
              variants={reduced ? undefined : fadeUp}
              style={{
                background: "var(--bg)",
                padding: 40,
                display: "flex",
                flexDirection: "column",
                gap: 18,
                position: "relative",
                transition: "background .3s ease",
              }}
              whileHover={{ backgroundColor: "var(--bg-2)" }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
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
                  {r.n} / 06
                </span>
                <span
                  className="mono"
                  style={{
                    fontSize: 11,
                    color: "var(--accent)",
                    letterSpacing: ".14em",
                  }}
                >
                  {r.activity}
                </span>
              </div>
              <h3
                style={{
                  fontFamily: "var(--serif, Fraunces)",
                  fontWeight: 300,
                  fontSize: 30,
                  lineHeight: 1.08,
                  letterSpacing: "-.015em",
                }}
              >
                {r.title}
              </h3>
              <dl
                style={{
                  display: "grid",
                  gridTemplateColumns: "90px 1fr",
                  gap: "8px 18px",
                  fontSize: 14,
                  lineHeight: 1.5,
                  borderTop: "1px solid var(--line)",
                  paddingTop: 18,
                  marginTop: "auto",
                }}
              >
                {[
                  ["Description", r.desc],
                  ["Feelings", r.feel],
                  ["Learning", r.learn],
                  ["Action", r.apply],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "contents" }}>
                    <dt
                      className="mono"
                      style={{
                        fontSize: 10.5,
                        letterSpacing: ".14em",
                        textTransform: "uppercase",
                        color: "var(--muted)",
                        paddingTop: 3,
                      }}
                    >
                      {k}
                    </dt>
                    <dd style={{ color: "var(--ink-soft)" }}>{v}</dd>
                  </div>
                ))}
              </dl>
            </motion.article>
          ))}
        </motion.div>
      </div>
      <style>{`
        @media (max-width: 820px) {
          .journal-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
