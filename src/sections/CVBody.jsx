import { Reveal } from "@/components/RevealText";
import { MagneticButton } from "@/components/MagneticButton";
import {
  PORTFOLIO,
  EXPERIENCE,
  SKILL_GROUPS,
  SOFT,
} from "@/data/portfolio";

// CV — content sourced from cv.pdf in the project root. The "View CV" button
// opens the PDF in a new tab; "Print page" still works as a fallback for the
// styled HTML version. Print stylesheet (index.css) strips canvas, nav, cursor.
export function CVBody() {
  const stats = [
    ["Name", "Malshan S."],
    ["Title", PORTFOLIO.trainee || "Backend Engineer"],
    ["Email", PORTFOLIO.email],
    ["Phone", PORTFOLIO.phone],
    ["Location", PORTFOLIO.location],
    ["GitHub", "@MalshanD"],
  ];

  return (
    <section className="section-y" data-screen-label="04 CV Body">
      <div className="container-px">
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 12,
            marginBottom: 32,
            flexWrap: "wrap",
          }}
        >
          {/* Primary action: open the actual CV PDF in a new tab. */}
          <MagneticButton
            href={PORTFOLIO.cvPdf}
            external
            primary
            strength={0.25}
            className="print-hide"
          >
            View CV (PDF)
          </MagneticButton>
          {/* Secondary action: print this styled HTML version. */}
          <MagneticButton
            onClick={() => window.print()}
            strength={0.2}
            className="print-hide"
          >
            Print page
          </MagneticButton>
        </div>

        <div
          className="cv-wrap"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.4fr",
            gap: 56,
            alignItems: "start",
          }}
        >
          <Reveal as="aside" className="cv-side">
            <div
              style={{
                position: "sticky",
                top: 100,
                display: "flex",
                flexDirection: "column",
                gap: 28,
              }}
            >
              <div
                style={{
                  aspectRatio: "4 / 5",
                  borderRadius: 4,
                  overflow: "hidden",
                  background: "var(--bg-2)",
                  filter: "grayscale(.2)",
                }}
              >
                <img
                  src="/assets/photo.jpg"
                  alt={PORTFOLIO.name}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {stats.map(([k, v]) => (
                  <div
                    key={k}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      gap: 12,
                      borderTop: "1px solid var(--line)",
                      padding: "10px 0",
                    }}
                  >
                    <span
                      className="mono"
                      style={{
                        fontSize: 11,
                        color: "var(--muted)",
                        letterSpacing: ".12em",
                        textTransform: "uppercase",
                      }}
                    >
                      {k}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--serif, Fraunces)",
                        fontWeight: 300,
                        fontSize:
                          k === "Email" || k === "Phone" || k === "Title" ? 14 : 20,
                        textAlign: "right",
                        wordBreak: "break-word",
                      }}
                    >
                      {v}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="cv-body">
            <div style={{ display: "flex", flexDirection: "column", gap: 56 }}>
              <CVBlock title="About Me">
                <p className="body-text">{PORTFOLIO.bio}</p>
              </CVBlock>

              <CVBlock title="Work Experience">
                {EXPERIENCE.map((exp, i) => (
                  <CVItem
                    key={i}
                    when={exp.when}
                    title={exp.role}
                    where={`${exp.org} · ${exp.stack}`}
                  >
                    {exp.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </CVItem>
                ))}
              </CVBlock>

              <CVBlock title="Education">
                <CVItem
                  when="June 2022 — present"
                  title="BSc (Hons) in Information Technology"
                  where="Sri Lanka Institute of Information Technology (SLIIT) · Year 4"
                >
                  <li>Specialisation: Information Technology</li>
                  <li>Final-year research: MANO — applied ML investigation</li>
                  <li>
                    Coursework: Distributed Systems · Software Architecture ·
                    Database Systems · DevOps
                  </li>
                </CVItem>
              </CVBlock>

              <CVBlock title="Selected Projects">
                <CVItem
                  when="2025 — present"
                  title="MANO — Final-year Research"
                  where="Lead developer · Python · ML"
                >
                  <li>Designed and implemented the research codebase from scratch.</li>
                  <li>Shipped a public-facing site explaining the methodology to non-academic readers.</li>
                </CVItem>
                <CVItem
                  when="2025"
                  title="Online Learning Platform — Microservices"
                  where="Backend / Architecture · Java · Spring Boot · Docker"
                >
                  <li>Decomposed a monolith into independently deployable services with isolated databases.</li>
                  <li>Established service-to-service REST contracts and Docker-Compose dev workflow.</li>
                </CVItem>
              </CVBlock>

              <CVBlock title="Technical Skills">
                <SkillGroups groups={SKILL_GROUPS} />
              </CVBlock>

              <CVBlock title="Soft Skills">
                <SkillCloud items={SOFT} />
              </CVBlock>

              <CVBlock title="References">
                <p className="body-text" style={{ color: "var(--muted)" }}>
                  Available on request.
                </p>
              </CVBlock>
            </div>
          </Reveal>
        </div>
      </div>
      <style>{`
        @media (max-width: 980px) {
          .cv-wrap { grid-template-columns: 1fr !important; }
          .cv-wrap aside > div { position: static !important; }
        }
      `}</style>
    </section>
  );
}

function CVBlock({ title, children }) {
  return (
    <div>
      <h4
        className="mono"
        style={{
          fontSize: 11,
          letterSpacing: ".18em",
          textTransform: "uppercase",
          color: "var(--muted)",
          marginBottom: 22,
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <span
          aria-hidden="true"
          style={{ width: 8, height: 8, background: "var(--accent)" }}
        />
        {title}
      </h4>
      {children}
    </div>
  );
}

function CVItem({ when, title, where, children }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "120px 1fr",
        gap: 18,
        padding: "18px 0",
        borderTop: "1px solid var(--line)",
        fontSize: 14.5,
      }}
    >
      <div className="mono" style={{ fontSize: 11.5, color: "var(--muted)" }}>
        {when}
      </div>
      <div>
        <strong style={{ fontWeight: 500, display: "block", fontSize: 16, marginBottom: 4 }}>
          {title}
        </strong>
        <div style={{ color: "var(--muted)", fontSize: 13, marginBottom: 8 }}>
          {where}
        </div>
        <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 4, color: "var(--ink-soft)" }}>
          {children}
        </ul>
      </div>
    </div>
  );
}

// Grouped skills — readable layout for the CV page.
function SkillGroups({ groups }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {groups.map((g) => (
        <div
          key={g.label}
          style={{
            display: "grid",
            gridTemplateColumns: "200px 1fr",
            gap: 18,
            paddingTop: 14,
            borderTop: "1px solid var(--line)",
          }}
        >
          <div
            className="mono"
            style={{
              fontSize: 11,
              color: "var(--muted)",
              letterSpacing: ".14em",
              textTransform: "uppercase",
            }}
          >
            {g.label}
          </div>
          <SkillCloud items={g.items} />
        </div>
      ))}
    </div>
  );
}

function SkillCloud({ items }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
      {items.map((s) => (
        <span
          key={s}
          className="mono"
          style={{
            fontSize: 12,
            padding: "6px 12px",
            border: "1px solid var(--line-2)",
            borderRadius: 999,
            transition: "all .3s ease",
            cursor: "default",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--accent)";
            e.currentTarget.style.color = "var(--accent)";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--line-2)";
            e.currentTarget.style.color = "";
            e.currentTarget.style.transform = "";
          }}
        >
          {s}
        </span>
      ))}
    </div>
  );
}
