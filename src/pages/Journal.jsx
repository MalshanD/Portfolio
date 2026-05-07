import { PageHero } from "@/components/PageHero";
import { JournalBody } from "@/sections/JournalBody";
import { PageNav } from "@/components/PageNav";
import { PageGrid } from "@/components/PageGrid";

export default function Journal() {
  return (
    <main>
      <PageHero
        no="02"
        title="Reflective Journal"
        kicker="Section / 02"
        lede="Six structured Gibbs reflections — one per major PPW activity. Description, feelings, learning, action."
      />
      <JournalBody />
      <PageNav current="/journal" />
      <PageGrid current="/journal" compact />
    </main>
  );
}
