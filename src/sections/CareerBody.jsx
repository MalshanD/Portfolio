import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { CDP } from "@/data/portfolio";
import { stagger, fadeUp } from "@/animations/variants";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

// Vertical timeline with three SMART-decomposed phases. The timeline rule
// "draws" itself on scroll using a GSAP scrub timeline.
export function CareerBody() {
  const wrapRef = useRef(null);
  const lineRef = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (!wrapRef.current || !lineRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 75%",
            end: "bottom 75%",
            scrub: 0.5,
          },
        }
      );
    }, wrapRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section className="section-y" data-screen-label="03 Career Body">
      <div className="container-px">
        <div
          ref={wrapRef}
          className="timeline-wrap"
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 80,
          }}
        >
          {/* Drawing rule — sits behind the phase rows. */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: 119,
              top: 0,
              bottom: 0,
              width: 2,
              background: "var(--line-2)",
              opacity: 0.45,
            }}
          />
          <div
            ref={lineRef}
            aria-hidden="true"
            style={{
              position: "absolute",
              left: 119,
              top: 0,
              bottom: 0,
              width: 2,
              background: "var(--accent)",
            }}
          />
          {CDP.map((p, i) => (
            <motion.div
              key={i}
              variants={reduced ? undefined : stagger(0, 0.05)}
              initial={reduced ? undefined : "hidden"}
              whileInView={reduced ? undefined : "show"}
              viewport={{ once: true, amount: 0.2 }}
              className="phase-row"
              style={{
                display: "grid",
                gridTemplateColumns: "240px 1fr",
                gap: 56,
                alignItems: "start",
              }}
            >
              <motion.div
                variants={reduced ? undefined : fadeUp}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  borderTop: "2px solid var(--ink)",
                  paddingTop: 14,
                  position: "relative",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    top: -7,
                    left: 0,
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: "var(--accent)",
                    boxShadow: "0 0 0 4px var(--bg)",
                  }}
                />
                <span
                  className="mono"
                  style={{
                    fontSize: 11,
                    letterSpacing: ".16em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                  }}
                >
                  {p.label} · {p.when}
                </span>
                <span
                  style={{
                    fontFamily: "var(--serif, Fraunces)",
                    fontWeight: 300,
                    fontSize: 28,
                    lineHeight: 1,
                    letterSpacing: "-.015em",
                  }}
                >
                  {p.span}
                </span>
              </motion.div>
              <motion.div variants={reduced ? undefined : fadeUp}>
                <h3
                  style={{
                    fontFamily: "var(--serif, Fraunces)",
                    fontWeight: 300,
                    fontSize: 32,
                    lineHeight: 1.1,
                    letterSpacing: "-.015em",
                    marginBottom: 14,
                  }}
                >
                  {p.title}
                </h3>
                <p className="body-text">{p.body}</p>
                <div
                  className="smart-grid"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(5, 1fr)",
                    gap: 1,
                    background: "var(--line)",
                    marginTop: 28,
                    border: "1px solid var(--line)",
                  }}
                >
                  {p.smart.map((s, j) => (
                    <div
                      key={j}
                      style={{ background: "var(--bg)", padding: 18 }}
                    >
                      <div
                        style={{
                          fontFamily: "var(--serif, Fraunces)",
                          fontWeight: 400,
                          fontSize: 36,
                          lineHeight: 1,
                          color: "var(--accent)",
                          fontStyle: "italic",
                        }}
                      >
                        {s[0]}
                      </div>
                      <div
                        className="mono"
                        style={{
                          fontSize: 10,
                          textTransform: "uppercase",
                          letterSpacing: ".14em",
                          color: "var(--muted)",
                          marginTop: 8,
                        }}
                      >
                        {s[1]}
                      </div>
                      <p
                        style={{
                          fontSize: 13,
                          lineHeight: 1.5,
                          marginTop: 10,
                          color: "var(--ink-soft)",
                        }}
                      >
                        {s[2]}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 820px) {
          .phase-row { grid-template-columns: 1fr !important; gap: 24px !important; }
          .smart-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .timeline-wrap > div[aria-hidden] { display: none; }
        }
      `}</style>
    </section>
  );
}
