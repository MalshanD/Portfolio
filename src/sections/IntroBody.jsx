import { Reveal } from "@/components/RevealText";
import { PORTFOLIO } from "@/data/portfolio";

// Two-column intro: bio prose on the left, photo + key facts on the right.
export function IntroBody() {
  const facts = [
    ["Programme", "BSc (Hons) IT"],
    ["University", "SLIIT"],
    ["Year", "4 / 4 — 2025/26"],
    ["Focus", "Backend / Distributed"],
  ];

  return (
    <section className="section-y" data-screen-label="01 Intro Body">
      <div className="container-px">
        <div
          className="intro-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr",
            gap: 80,
            alignItems: "start",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <Reveal className="body-l">
              <p>{PORTFOLIO.bio}</p>
            </Reveal>
            <Reveal className="body-text" delay={0.15}>
              <p>{PORTFOLIO.bio2}</p>
            </Reveal>
            <Reveal delay={0.3}>
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  flexWrap: "wrap",
                  marginTop: 16,
                }}
              >
                {PORTFOLIO.values.map((v) => (
                  <span
                    key={v}
                    className="mono"
                    style={{
                      fontSize: 11,
                      padding: "6px 12px",
                      border: "1px solid var(--line-2)",
                      borderRadius: 999,
                      letterSpacing: ".06em",
                    }}
                  >
                    {v}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal
            delay={0.2}
            as="aside"
            className="flex flex-col gap-[18px]"
          >
            <div
              style={{
                aspectRatio: "4 / 5",
                borderRadius: 4,
                overflow: "hidden",
                background: "var(--bg-2)",
                position: "relative",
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
            <dl
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 13,
                color: "var(--ink-soft)",
                lineHeight: 1.7,
                marginTop: 16,
              }}
            >
              {facts.map(([k, v], i) => (
                <div
                  key={k}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    borderTop: "1px solid var(--line)",
                    borderBottom:
                      i === facts.length - 1 ? "1px solid var(--line)" : "0",
                    padding: "10px 0",
                  }}
                >
                  <dt
                    className="mono"
                    style={{
                      color: "var(--muted)",
                      fontSize: 11,
                      letterSpacing: ".12em",
                      textTransform: "uppercase",
                    }}
                  >
                    {k}
                  </dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
      <style>{`
        @media (max-width: 820px) {
          .intro-grid { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
