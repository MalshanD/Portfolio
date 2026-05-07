import { PageHero } from "@/components/PageHero";
import { CertsBody } from "@/sections/CertsBody";
import { PageNav } from "@/components/PageNav";
import { PageGrid } from "@/components/PageGrid";

export default function Certs() {
  return (
    <main>
      <PageHero
        no="06"
        title="Certificates &amp; Evidence"
        kicker="Section / 06"
        lede="Tangible proof of skills picked up outside the curriculum. Replace the placeholder cards in src/data/portfolio.js with real images or PDFs."
      />
      <CertsBody />
      <PageNav current="/certs" />
      <PageGrid current="/certs" compact />
    </main>
  );
}
