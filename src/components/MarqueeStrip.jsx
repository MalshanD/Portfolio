// Infinite editorial marquee — used between sections / as hero foot.
// Pure CSS animation; no JS scroll listener. The track is duplicated so the
// translate(-50%) loop is seamless.
export function MarqueeStrip({
  items = [
    // "Microservices",
    // "Spring Boot",
    // "Docker",
    // "Redis",
    // "Java",
    // "Distributed Systems",
  ],
}) {
  const Track = () => (
    <div className="strip-track">
      {items.map((it, i) => (
        <span key={`a-${i}`}>
          <em>{it}</em>
        </span>
      ))}
      <span className="star" />
      {items.map((it, i) => (
        <span key={`b-${i}`}>{it}</span>
      ))}
      <span className="star" />
    </div>
  );
  return (
    <div className="strip print-hide" aria-hidden="true">
      <Track />
      <Track />
    </div>
  );
}
