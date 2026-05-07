import { PageHero } from "@/components/PageHero";
import { CareerBody } from "@/sections/CareerBody";
import { PageNav } from "@/components/PageNav";
import { PageGrid } from "@/components/PageGrid";

export default function Career() {
  return (
    <main>
      <PageHero
        no="03"
        title="Career Plan"
        kicker="Section / 03"
        lede="Short, medium, and long-term horizons — each broken into a SMART goal so the timeline is testable, not aspirational."
      />
      <CareerBody />
      <PageNav current="/career" />
      <PageGrid current="/career" compact />
    </main>
  );
}
