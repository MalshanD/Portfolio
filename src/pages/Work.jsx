import { PageHero } from "@/components/PageHero";
import { WorkBody } from "@/sections/WorkBody";
import { PageNav } from "@/components/PageNav";
import { PageGrid } from "@/components/PageGrid";

export default function Work() {
  return (
    <main>
      <PageHero
        no="05"
        title="Selected Work"
        kicker="Section / 05"
        lede="Projects with public repos, written for non-tutorial credibility. Hover a row for a quick preview; tap a project for the live site or repository."
      />
      <WorkBody />
      <PageNav current="/work" />
      <PageGrid current="/work" compact />
    </main>
  );
}
