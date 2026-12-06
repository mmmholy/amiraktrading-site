import { IMG } from "@/lib/site";
import {
  Arrow,
  Container,
  GoldButton,
  Hero,
  ImageCards,
  PackSizes,
  QuoteBand,
  SplitPanel,
  SupplyLine,
  TileGrid,
} from "@/components/sites/amirak/sections";

export default function Home() {
  return (
    <>
      <Hero img={IMG.heroField} caption="From the sunflower fields of Russia, Ukraine and Türkiye to kitchens across Ethiopia" />

      <section className="pb-6 pt-16 md:pt-24">
        <Container>
          <h1 className="max-w-[18ch] font-serif text-[40px] leading-[1.06] text-ink md:text-[56px]">
            Refined sunflower oil, imported for Ethiopia
          </h1>
          <p className="mt-6 max-w-[64ch] text-[17px] leading-[1.7] text-muted">
            Amirak Trading is a sunflower oil import company. We buy refined, fortified sunflower oil direct from established
            refineries, ship it through the Port of Djibouti and supply shops, distributors and kitchens across Ethiopia.
          </p>
          <div className="mt-9">
            <GoldButton href="/sunflower-oil/">
              Our sunflower oil <Arrow />
            </GoldButton>
          </div>
          <SupplyLine />
        </Container>
      </section>

      <section className="pb-6 pt-16 md:pt-24">
        <Container>
          <div className="mb-10 grid gap-6 md:grid-cols-2 md:items-end">
            <h2 className="font-serif text-[34px] text-ink md:text-[40px]">Who we supply</h2>
            <p className="text-[16px] leading-[1.7] text-muted">
              One product in four pack sizes, priced for businesses that reorder every month.
            </p>
          </div>
          <TileGrid
            tiles={[
              { img: IMG.market, label: "Shops & Supermarkets", href: "/sunflower-oil/" },
              { img: IMG.warehouse, label: "Distributors & Wholesalers", href: "/supply/" },
              { img: IMG.frying, label: "Restaurants & Caterers", href: "/sunflower-oil/" },
              { img: IMG.seeds, label: "Direct from Refineries", href: "/supply/" },
              { img: IMG.ship, label: "Shipped via Djibouti", href: "/supply/" },
              { img: IMG.fieldClose, label: "Fortified with Vitamins A & D", href: "/sunflower-oil/" },
              { img: IMG.containers, label: "Full-Container Orders", href: "/supply/" },
            ]}
            cta={{ label: "Request a Quote", href: "/contact/" }}
          />
        </Container>
      </section>

      <SplitPanel
        img={IMG.shipSea}
        eyebrow="Supply & Delivery"
        title="One importer for the whole route"
        body="We buy at the refinery, book the sea freight, handle the paperwork at Djibouti and arrange customs clearance and inland trucking. You deal with one company from the quote to the delivery."
        href="/supply/"
        cta="How supply works"
      />

      <section className="pb-20 pt-24 md:pb-28 md:pt-36">
        <Container>
          <div className="mb-4 grid gap-6 md:grid-cols-2 md:items-end">
            <h2 className="font-serif text-[34px] text-ink md:text-[40px]">Pack sizes</h2>
            <p className="text-[16px] leading-[1.7] text-muted">The same refined sunflower oil in every pack. Mix sizes in one order.</p>
          </div>
          <PackSizes />
        </Container>
      </section>

      <section className="pb-20 md:pb-28">
        <Container>
          <ImageCards
            cards={[
              { img: IMG.fieldBlue, title: "Quality & documents with every shipment", href: "/sunflower-oil/" },
              { img: IMG.containers, title: "How an order gets to you", href: "/supply/" },
            ]}
          />
        </Container>
      </section>

      <QuoteBand />
    </>
  );
}
