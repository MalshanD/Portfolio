import { useEffect, useState } from "react";

// Live-clock footer. Shows ISO time in Colombo and version stamp.
export function Footer() {
  const [now, setNow] = useState("");
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const fmt = d.toLocaleTimeString("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        timeZone: "Asia/Colombo",
      });
      setNow(`${fmt} · COLOMBO`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer
      className="container-px print-hide"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        padding: "28px 0",
        borderTop: "1px solid var(--line)",
        marginTop: 64,
        fontFamily: "var(--mono)",
        fontSize: 11,
        color: "var(--muted)",
        letterSpacing: ".06em",
      }}
    >
      <div>© 2026 · Malshan Shalinda</div>
      <div style={{ textAlign: "center" }}>SLIIT · PPW 2025/26</div>
      <div style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
        {now || "—"}
      </div>
    </footer>
  );
}
