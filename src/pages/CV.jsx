import { PageHero } from "@/components/PageHero";
import { CVBody } from "@/sections/CVBody";
import { PageNav } from "@/components/PageNav";
import { PageGrid } from "@/components/PageGrid";

export default function CV() {
  return (
    <main>
      <PageHero
        no="04"
        title="Curriculum Vitae"
        kicker="Section / 04"
        lede="A printable, recruiter-friendly CV. Use the print button to save as PDF — chrome and canvas are stripped automatically."
      />
      <CVBody />
      <PageNav current="/cv" />
      <PageGrid current="/cv" compact />
    </main>
  );
}
