import type { Metadata } from "next";
import { IMG } from "@/lib/site";
import { Container, Hero, PageIntro, QuoteBand, SplitPanel } from "@/components/sites/amirak/sections";

export const metadata: Metadata = {
  title: "Supply & Delivery to Ethiopia",
  description:
    "Sunflower oil bought direct from refineries in Türkiye, the UAE and the Black Sea region, shipped through the Port of Djibouti and delivered in Ethiopia.",
};

const ROUTE = [
  ["01", "Refinery", "Oil is bought direct from crushing and refining plants in Türkiye, the UAE and the Black Sea region."],
  ["02", "Sea freight", "Packed oil is loaded into containers and shipped, insured, to the Port of Djibouti."],
  ["03", "Djibouti", "Discharge, transit documents and onward booking to Ethiopia."],
  ["04", "Ethiopia", "Customs clearance and inland trucking to the agreed delivery point."],
];

const QUOTE = [
  "Price per carton or per tonne",
  "Brand and pack sizes",
  "Delivery point and estimated arrival date",
  "Payment terms",
  "Minimum order for your location",
];

export default function Supply() {
  return (
    <>
      <Hero img={IMG.ship} kicker="SUPPLY & DELIVERY" title="How the oil gets to you" />
      <PageIntro title="From refinery to your warehouse">
        <p>
          Ethiopia is landlocked, so every litre of imported oil crosses a sea and a border. We manage that route for you:
          buying at the source, shipping to Djibouti and moving the oil inland.
        </p>
        <p>Buying direct from refineries keeps the price down and lets us check each lot before it ships.</p>
      </PageIntro>

      <section className="pb-8">
        <Container>
          <ol className="grid border-t border-line md:grid-cols-4">
            {ROUTE.map(([n, t, d], i) => (
              <li key={n} className={`border-b border-line py-8 md:pr-8 ${i < 3 ? "md:border-r" : ""} ${i > 0 ? "md:pl-8" : ""}`}>
                <p className="font-serif text-[15px] text-gold">{n}</p>
                <p className="mt-2 font-serif text-[26px] text-ink">{t}</p>
                <p className="mt-3 text-[15px] leading-[1.65] text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <SplitPanel
        img={IMG.containers}
        eyebrow="What every quote confirms"
        title="No surprises after you order"
        body={QUOTE.join(" · ")}
        href="/contact/"
        cta="Request a quote"
      />
      <div className="h-16 md:h-24" />
      <QuoteBand />
    </>
  );
}
