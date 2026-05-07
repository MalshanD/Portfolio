import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { PROJECTS } from "@/data/portfolio";
import { Reveal } from "@/components/RevealText";
import { MagneticButton } from "@/components/MagneticButton";

// Two-pane projects view:
//  1. A list of projects (huge serif names, hover reveals stack).
//  2. Detail cards for non-placeholder projects with repo + live links.
// Floating preview card tracks the cursor while hovering a list row.
export function WorkBody() {
  const [hover, setHover] = useState(null);
  const previewRef = useRef(null);

  const onMove = (e, p) => {
    setHover(p);
    const el = previewRef.current;
    if (!el) return;
    el.style.left = e.clientX + 24 + "px";
    el.style.top = e.clientY - 100 + "px";
  };

  return (
    <section className="section-y" data-screen-label="05 Work Body">
      <div className="container-px">
        <Reveal>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: 1,
              background: "var(--line)",
              borderBlock: "1px solid var(--line)",
            }}
          >
            {PROJECTS.map((p, i) => (
              <a
                key={i}
                className="project-row"
                href={p.repo === "#" ? undefined : p.repo}
                target="_blank"
                rel="noreferrer"
                onPointerEnter={(e) => onMove(e, p)}
                onPointerMove={(e) => onMove(e, p)}
                onPointerLeave={() => setHover(null)}
                style={{
                  background: "var(--bg)",
                  display: "grid",
                  gridTemplateColumns: "80px 80px 1fr 220px 110px",
                  alignItems: "center",
                  gap: 24,
                  padding: "28px 0",
                  position: "relative",
                  cursor: "pointer",
                  opacity: p.placeholder ? 0.55 : 1,
                  transition: "padding .35s ease, background .35s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.paddingLeft = "24px";
                  e.currentTarget.style.paddingRight = "24px";
                  e.currentTarget.style.background = "var(--bg-2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.paddingLeft = "0px";
                  e.currentTarget.style.paddingRight = "0px";
                  e.currentTarget.style.background = "var(--bg)";
                }}
              >
                <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>
                  {p.n}
                </span>
                <span className="mono" style={{ fontSize: 12, color: "var(--muted)" }}>
                  {p.year}
                </span>
                <h3
                  style={{
                    fontFamily: "var(--serif, Fraunces)",
                    fontWeight: 300,
                    fontSize: 36,
                    lineHeight: 1,
                    letterSpacing: "-.02em",
                    transition: "color .4s ease, font-style .4s ease",
                  }}
                >
                  {p.name}
                </h3>
                <span
                  className="mono stack-pill"
                  style={{
                    fontSize: 11,
                    letterSpacing: ".06em",
                    color: "var(--ink-soft)",
                  }}
                >
                  {p.stack}
                </span>
                <span
                  className="mono role"
                  style={{
                    fontSize: 11,
                    textAlign: "right",
                    color: "var(--muted)",
                    textTransform: "uppercase",
                    letterSpacing: ".14em",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    gap: 8,
                  }}
                >
                  {p.placeholder ? "Reserved" : "Visit"}{" "}
                  <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            className="project-cards"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: 24,
              marginTop: 48,
            }}
          >
            {PROJECTS.filter((p) => !p.placeholder).map((p, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35 }}
                style={{
                  padding: "24px 0",
                  borderTop: "1px solid var(--line)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <strong
                    style={{
                      fontFamily: "var(--serif, Fraunces)",
                      fontWeight: 300,
                      fontSize: 24,
                    }}
                  >
                    {p.name}
                  </strong>
                  <span
                    className="mono"
                    style={{
                      fontSize: 11,
                      color: "var(--muted)",
                      letterSpacing: ".12em",
                      textTransform: "uppercase",
                    }}
                  >
                    {p.role}
                  </span>
                </div>
                <p className="body-text" style={{ fontSize: 14 }}>
                  {p.blurb}
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: 16,
                    flexWrap: "wrap",
                    fontFamily: "var(--mono)",
                    fontSize: 11.5,
                  }}
                >
                  {p.tags.map((t) => (
                    <span key={t} style={{ color: "var(--muted)" }}>
                      // {t}
                    </span>
                  ))}
                </div>
                <div style={{ display: "flex", gap: 14, marginTop: 6 }}>
                  <MagneticButton
                    href={p.repo}
                    external
                    strength={0.2}
                    style={{ padding: "10px 16px", fontSize: 11 }}
                  >
                    Repository
                  </MagneticButton>
                  {p.site && (
                    <MagneticButton
                      href={p.site}
                      external
                      primary
                      strength={0.2}
                      style={{ padding: "10px 16px", fontSize: 11 }}
                    >
                      Live site
                    </MagneticButton>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Floating cursor preview */}
      <div
        ref={previewRef}
        aria-hidden="true"
        style={{
          position: "fixed",
          pointerEvents: "none",
          width: 380,
          height: 240,
          borderRadius: 12,
          overflow: "hidden",
          background: "var(--ink)",
          boxShadow: "var(--shadow-md)",
          opacity: hover ? 1 : 0,
          transform: hover ? "scale(1)" : "scale(.92)",
          transition:
            "opacity .25s ease, transform .25s cubic-bezier(.2,.8,.2,1)",
          zIndex: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#666",
          fontFamily: "var(--mono)",
          fontSize: 11,
          background:
            "linear-gradient(135deg, #1a1a1a, #2a2a2a)",
        }}
      >
        {hover ? <span>{hover.name.toUpperCase()} · {hover.stack}</span> : null}
      </div>

      <style>{`
        @media (max-width: 820px) {
          .project-row { grid-template-columns: 60px 1fr 90px !important; }
          .project-row .stack-pill, .project-row .role { display: none !important; }
          .project-cards { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
