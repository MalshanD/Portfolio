import { HomeHero } from "@/sections/HomeHero";
import { PageGrid } from "@/components/PageGrid";
import { MarqueeStrip } from "@/components/MarqueeStrip";

export default function Home() {
  return (
    <main>
      <HomeHero />
      <MarqueeStrip />
      <PageGrid current="/" />
    </main>
  );
}
