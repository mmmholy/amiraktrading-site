import type { Metadata } from "next";
import { IMG } from "@/lib/site";
import { Container, Hero, ImageCards, PageIntro, QuoteBand } from "@/components/sites/amirak/sections";

export const metadata: Metadata = {
  title: "About Us",
  description: "Amirak Trading is a sunflower oil import company supplying businesses across Ethiopia.",
};

const PRINCIPLES = [
  ["One product", "We only import refined sunflower oil, and we know it well."],
  ["Direct sourcing", "We buy from refineries, not through chains of middlemen."],
  ["Written quotes", "Price, brand, delivery date and terms are confirmed before you pay."],
  ["Documents you can check", "Every shipment comes with its certificates."],
];

export default function About() {
  return (
    <>
      <Hero img={IMG.fieldBlue} kicker="ABOUT US" title="A sunflower oil company" />
      <PageIntro title="Bringing reliable cooking oil to Ethiopia">
        <p>
          Ethiopia buys most of its cooking oil from abroad, and sunflower oil is what many households and kitchens prefer.
          Supply is often uneven, and prices change with every shipment.
        </p>
        <p>
          Amirak Trading was set up to be the importer buyers can count on: the same quality in every carton, a fair price and
          delivery dates that hold.
        </p>
      </PageIntro>

      <section className="bg-cream py-20 md:py-24">
        <Container>
          <h2 className="font-serif text-[32px] text-ink md:text-[38px]">How we work</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-4">
            {PRINCIPLES.map(([t, d]) => (
              <div key={t} className="border-t-2 border-gold pt-5">
                <p className="font-serif text-[22px] text-ink">{t}</p>
                <p className="mt-2 text-[15px] leading-[1.65] text-muted">{d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <ImageCards
            cards={[
              { img: IMG.fieldClose, title: "Our sunflower oil", href: "/sunflower-oil/" },
              { img: IMG.ship, title: "Supply & delivery", href: "/supply/" },
            ]}
          />
        </Container>
      </section>
      <QuoteBand />
    </>
  );
}
