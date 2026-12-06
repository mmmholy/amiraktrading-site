import type { Metadata } from "next";
import Image from "next/image";
import { IMG } from "@/lib/site";
import { Container, Hero, PackSizes, PageIntro, QuoteBand } from "@/components/sites/amirak/sections";

export const metadata: Metadata = {
  title: "Refined Sunflower Oil, 1 L to 20 L",
  description:
    "Refined, winterised sunflower oil fortified with vitamins A and D. 1 L, 3 L and 5 L PET bottles and 20 L jerrycans for the Ethiopian market.",
};

const SPEC = [
  ["Oil", "100% sunflower seed oil"],
  ["Processing", "Refined, bleached, deodorised and winterised, so it stays clear in cool weather"],
  ["Fortification", "Vitamins A and D, as required for edible oil sold in Ethiopia"],
  ["Packaging", "Food-grade PET bottles and HDPE jerrycans with sealed caps"],
  ["Labelling", "Amharic and English"],
  ["Shelf life", "Stated on each lot's certificate of analysis"],
];

const DOCS = [
  "Certificate of analysis from the refinery",
  "Certificate of origin",
  "Health certificate",
  "Halal certificate",
  "Documents for Ethiopian Food and Drug Authority clearance",
];

export default function SunflowerOil() {
  return (
    <>
      <Hero img={IMG.fieldClose} kicker="SUNFLOWER OIL" title="Refined sunflower oil" />
      <PageIntro title="A light, clean cooking oil for every kitchen">
        <p>
          Sunflower oil is light, clear and neutral in taste, good for frying, baking and everyday cooking. Ours is fully
          refined and fortified with vitamins A and D for the Ethiopian market.
        </p>
        <p>We supply one product in four pack sizes, so shops, distributors and kitchens can order exactly what sells.</p>
      </PageIntro>

      <section className="pb-20">
        <Container>
          <PackSizes />
        </Container>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <Container className="grid gap-14 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-[32px] text-ink md:text-[38px]">Product details</h2>
            <dl className="mt-8 border-t border-line">
              {SPEC.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[38%_1fr] gap-4 border-b border-line py-4 text-[15.5px]">
                  <dt className="font-semibold text-ink">{k}</dt>
                  <dd className="text-muted">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="font-serif text-[32px] text-ink md:text-[38px]">Documents with every shipment</h2>
            <ul className="mt-8 border-t border-line">
              {DOCS.map((d) => (
                <li key={d} className="flex gap-4 border-b border-line py-4 text-[15.5px] text-muted">
                  <span className="mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full bg-gold" />
                  {d}
                </li>
              ))}
            </ul>
            <div className="relative mt-10 aspect-[16/9]">
              <Image src={IMG.seeds} alt="Sunflower seeds" fill sizes="(min-width:768px) 45vw, 100vw" className="object-cover" />
            </div>
          </div>
        </Container>
      </section>
      <QuoteBand />
    </>
  );
}
