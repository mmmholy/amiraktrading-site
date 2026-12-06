import type { Metadata } from "next";
import { IMG } from "@/lib/site";
import { Container, Hero } from "@/components/sites/amirak/sections";
import { QuoteForm } from "@/components/sites/amirak/quote-form";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Request a wholesale quote for refined sunflower oil delivered in Ethiopia. Leave your details and our sales team will contact you.",
};

const STEPS = [
  ["Send your details", "Pack size, quantity and the city you need it delivered to."],
  ["We contact you", "Our sales team calls or emails you, usually within one business day."],
  ["Written quote", "Price, brand, delivery date and payment terms, confirmed before you pay."],
];

export default function Contact() {
  return (
    <>
      <Hero img={IMG.warehouse} kicker="CONTACT" title="Request a quote" />
      <section className="bg-cream py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-[0.8fr_1.4fr] md:gap-16">
          <div>
            <h2 className="font-serif text-[32px] leading-tight text-ink md:text-[38px]">Tell us what you need</h2>
            <p className="mt-4 text-[16px] leading-[1.7] text-muted">
              Leave your details and we&apos;ll contact you. No account or payment needed to get a price.
            </p>
            <ol className="mt-10 border-t border-line">
              {STEPS.map(([t, d], i) => (
                <li key={t} className="flex gap-5 border-b border-line py-5">
                  <span className="font-serif text-[15px] text-gold">0{i + 1}</span>
                  <div>
                    <p className="font-semibold text-ink">{t}</p>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-muted">{d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <QuoteForm />
        </Container>
      </section>
    </>
  );
}
