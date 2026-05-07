import { Reveal, RevealWords } from "@/components/RevealText";

// Editorial hero: kicker → display headline → lede → meta-row.
// Hero gets its own padding because it's full-bleed (not section-y).
export function HomeHero() {
  return (
    <section
      data-screen-label="00 Home"
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "140px var(--gutter) 80px",
        position: "relative",
      }}
    >
      <div className="container-px" style={{ width: "100%" }}>
        <Reveal className="kicker">
          Portfolio · 2026 · Professional &amp; Personal Development
        </Reveal>
        <RevealWords
          words={["Malshan", "<em>Shalinda</em>", "."]}
          className="display"
          as="h1"
        />
        <Reveal className="body-l" delay={0.5}>
          <p style={{ marginTop: 32 }}>
            Full Stack Engineer · Year 4 undergraduate at SLIIT. Building
            scalable backend systems with Java, Spring Boot, and a healthy
            respect for boring, reliable infrastructure.
          </p>
        </Reveal>
        <Reveal delay={0.7}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "32px 56px",
              marginTop: 56,
              paddingTop: 28,
              borderTop: "1px solid var(--line)",
            }}
          >
            {[
              ["Discipline", "Full Stack Engineering"],
              ["Programme", "BSc (Hons) IT — Year 4"],
              ["Institution", "SLIIT"],
              ["Based in", "Colombo, Sri Lanka"],
              ["Status", "Available · 2026", true],
            ].map(([k, v, ember]) => (
              <div
                key={k}
                style={{ display: "flex", flexDirection: "column", gap: 6 }}
              >
                <span
                  className="mono"
                  style={{
                    fontSize: 11,
                    letterSpacing: ".16em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                  }}
                >
                  {k}
                </span>
                <span
                  style={{
                    fontSize: 15,
                    color: ember ? "var(--accent)" : "var(--ink)",
                  }}
                >
                  {v}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
