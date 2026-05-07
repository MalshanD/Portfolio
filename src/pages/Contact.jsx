import { PageHero } from "@/components/PageHero";
import { ContactBody } from "@/sections/ContactBody";
import { PageNav } from "@/components/PageNav";
import { PageGrid } from "@/components/PageGrid";

export default function Contact() {
  return (
    <main>
      <PageHero
        no="07"
        title="Contact"
        kicker="Section / 07"
        lede="The fastest paths to reach me — and a guarantee on response time."
      />
      <ContactBody />
      <PageNav current="/contact" />
      <PageGrid current="/contact" compact />
    </main>
  );
}
