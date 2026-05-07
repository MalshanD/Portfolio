import { PageHero } from "@/components/PageHero";
import { IntroBody } from "@/sections/IntroBody";
import { PageNav } from "@/components/PageNav";
import { PageGrid } from "@/components/PageGrid";

export default function Intro() {
  return (
    <main>
      <PageHero
        no="01"
        title="Introduction"
        kicker="Section / 01"
        lede="Who I am, where I come from, and what I'm trying to build a career around."
      />
      <IntroBody />
      <PageNav current="/intro" />
      <PageGrid current="/intro" compact />
    </main>
  );
}
