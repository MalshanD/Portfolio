import { Reveal } from "./RevealText";

// Reusable hero block for non-Home pages. Number + title + optional lede.
export function PageHero({ no, title, kicker, lede }) {
  return (
    <section className="section-y" data-screen-label={`${no} ${title}`}>
      <div className="container-px">
        <Reveal className="kicker">{kicker || `Section / ${no}`}</Reveal>
        <Reveal className="title-xl mt-6" delay={0.1} as="h1">
          {title}
        </Reveal>
        {lede && (
          <Reveal className="body-l mt-8" delay={0.25}>
            {lede}
          </Reveal>
        )}
      </div>
    </section>
  );
}
