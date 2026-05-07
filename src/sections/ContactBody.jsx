import { useEffect, useState } from "react";
import { RevealWords, Reveal } from "@/components/RevealText";
import { useMagnetic } from "@/hooks/useMagnetic";
import { ContactForm } from "@/components/ContactForm";
import { PORTFOLIO } from "@/data/portfolio";

// Massive serif "Let's build something." headline above a contact grid.
// Each grid card has an underline that slides in on hover (magnetic on links).
// Below the grid, a full contact form (powered by EmailJS).
export function ContactBody() {
  const [now, setNow] = useState("—");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setNow(
        d.toLocaleTimeString("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Colombo",
        }) + " · COLOMBO"
      );
    };
    tick();
    const id = setInterval(tick, 1000 * 30);
    return () => clearInterval(id);
  }, []);

  const cards = [
    { k: "Email", v: PORTFOLIO.email, href: `mailto:${PORTFOLIO.email}` },
    { k: "Phone", v: PORTFOLIO.phone, href: `tel:${PORTFOLIO.phone.replace(/\s/g, "")}` },
    { k: "GitHub", v: "@MalshanD ↗", href: PORTFOLIO.github, external: true },
    { k: "LinkedIn", v: "malshan-shalinda ↗", href: PORTFOLIO.linkedin, external: true },
    { k: "Location", v: PORTFOLIO.location },
    { k: "Status", v: "Open to roles · 2026", ember: true },
    { k: "Local time", v: now },
    { k: "Response", v: "< 24 hours" },
  ];

  return (
    <section
      className="section-y"
      data-screen-label="07 Contact Body"
      style={{ paddingTop: 0, borderTop: "none" }}
    >
      <div className="container-px">
        <RevealWords
          as="h2"
          words={["Let's", "<em>build</em>", "<br/>", "something."]}
          className="font-serif"
        />
        <div
          className="contact-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 32,
            borderTop: "1px solid var(--line)",
            paddingTop: 56,
            marginTop: 64,
          }}
        >
          {cards.map((c) => (
            <ContactCard key={c.k} {...c} />
          ))}
        </div>

        {/* ─── Contact form ─── */}
        <Reveal delay={0.1}>
          <div
            className="contact-form-wrap"
            style={{
              marginTop: 96,
              paddingTop: 56,
              borderTop: "1px solid var(--line)",
              display: "grid",
              gridTemplateColumns: "260px 1fr",
              gap: 56,
              alignItems: "start",
            }}
          >
            <div>
              <span
                className="mono"
                style={{
                  fontSize: 11,
                  letterSpacing: ".18em",
                  textTransform: "uppercase",
                  color: "var(--muted)",
                }}
              >
                Or send a message
              </span>
              <h3
                style={{
                  fontFamily: "var(--serif, Fraunces)",
                  fontWeight: 300,
                  fontSize: 36,
                  lineHeight: 1.1,
                  letterSpacing: "-.02em",
                  marginTop: 14,
                }}
              >
                Tell me what you're <em style={{ color: "var(--accent)" }}>building.</em>
              </h3>
              <p
                className="body-text"
                style={{ fontSize: 14, marginTop: 16, color: "var(--ink-soft)" }}
              >
                Recruiters, collaborators, or just curious — drop a line and I'll
                reply within a day. Honest replies, no auto-responder.
              </p>
            </div>
            <ContactForm />
          </div>
        </Reveal>
      </div>
      <style>{`
        h2.font-serif {
          font-family: var(--serif, Fraunces);
          font-weight: 300;
          font-size: clamp(64px, 14vw, 220px);
          line-height: .88;
          letter-spacing: -.04em;
          margin-bottom: 64px;
        }
        h2.font-serif em { font-style: italic; color: var(--accent); }
        @media (max-width: 820px) {
          .contact-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .contact-form-wrap { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </section>
  );
}

function ContactCard({ k, v, href, external, ember }) {
  const ref = useMagnetic(href ? 0.15 : 0);
  const inner = (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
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
        className="contact-v"
        style={{
          fontSize: 16,
          color: ember ? "var(--accent)" : "var(--ink)",
          position: "relative",
          display: "inline-block",
          width: "max-content",
          maxWidth: "100%",
        }}
      >
        {v}
      </span>
    </div>
  );
  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        style={{ display: "block" }}
        onMouseEnter={(e) => {
          const el = e.currentTarget.querySelector(".contact-v");
          if (el) el.style.borderBottom = "1px solid currentColor";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget.querySelector(".contact-v");
          if (el) el.style.borderBottom = "";
        }}
      >
        {inner}
      </a>
    );
  }
  return <div>{inner}</div>;
}
