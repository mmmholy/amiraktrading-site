import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { IMG } from "@/lib/site";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1240px] px-5 md:px-10 ${className}`}>{children}</div>;
}

export function GoldButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-3 bg-gold px-7 py-[15px] text-[15px] font-semibold tracking-[0.02em] text-navy transition hover:bg-gold-light"
    >
      {children}
    </Link>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

/* Full-bleed photographic hero */
export function Hero({ img, caption, title, kicker }: { img: string; caption?: string; title?: string; kicker?: string }) {
  return (
    <section className="relative h-[62vh] min-h-[440px] w-full overflow-hidden bg-navy md:h-[78vh]">
      <Image src={img} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-navy/55 via-navy/10 to-navy/60" />
      {title ? (
        <Container className="relative flex h-full flex-col justify-end pb-14 md:pb-20">
          {kicker && <p className="mb-4 text-[12px] font-semibold tracking-[0.28em] text-gold-light">{kicker}</p>}
          <h1 className="max-w-[16ch] font-serif text-[40px] leading-[1.05] text-white md:text-[64px]">{title}</h1>
        </Container>
      ) : (
        caption && (
          <p className="absolute bottom-8 left-1/2 w-full -translate-x-1/2 px-5 text-center text-[15px] tracking-[0.02em] text-white/90 md:text-[17px]">
            {caption}
          </p>
        )
      )}
    </section>
  );
}

/* Line-art supply chain strip: seed → field → refinery → ship → truck → shop */
export function SupplyLine() {
  const s = { fill: "none", stroke: "#3d5368", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 1000 170" className="mt-14 w-full" role="img" aria-label="From sunflower field to refinery, ship, truck and shop">
      <path d="M20 150 H980" {...s} />
      {/* sunflower */}
      <g transform="translate(70 0)">
        <path d="M30 150 V70" {...s} />
        <path d="M30 118 q-22 -4 -26 -22 q20 2 26 22z M30 104 q22 -4 26 -22 q-20 2 -26 22z" {...s} />
        {Array.from({ length: 12 }).map((_, i) => (
          <ellipse key={i} cx="30" cy="30" rx="5" ry="11" transform={`rotate(${i * 30} 30 48)`} {...s} />
        ))}
        <circle cx="30" cy="48" r="10" fill="#d6a12a" stroke="#3d5368" strokeWidth="1.6" />
      </g>
      {/* seeds */}
      <g transform="translate(200 105)">
        {[0, 18, 36, 9, 27].map((x, i) => (
          <path key={i} d={`M${x} ${i > 2 ? 20 : 34} q6 -14 0 -22 q-6 8 0 22z`} {...s} />
        ))}
      </g>
      {/* refinery */}
      <g transform="translate(320 40)">
        <path d="M0 110 V50 h40 v60 M40 110 V30 h30 v80 M70 110 V60 l30 -14 v14 l30 -14 v64" {...s} />
        <path d="M14 50 V14 M26 50 V22" {...s} />
        <path d="M14 10 q6 -8 14 -4 M26 18 q6 -8 14 -4" {...s} />
        <rect x="48" y="44" width="14" height="10" {...s} />
        <circle cx="112" cy="92" r="10" fill="#d6a12a" stroke="#3d5368" strokeWidth="1.6" />
      </g>
      {/* ship */}
      <g transform="translate(500 70)">
        <path d="M0 50 h170 l-18 26 H18z" {...s} />
        <path d="M20 50 V30 h28 v20 M52 50 V30 h28 v20 M84 50 V30 h28 v20 M116 50 V18 h22 v32" {...s} />
        <path d="M120 18 V6 h14 v12" {...s} />
        <path d="M-10 88 q12 -6 24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0 t24 0" {...s} />
      </g>
      {/* truck */}
      <g transform="translate(720 82)">
        <path d="M0 58 V10 h86 v48 M86 26 h28 l18 18 v14 H86" {...s} />
        <circle cx="22" cy="62" r="9" fill="#f7f4ee" stroke="#3d5368" strokeWidth="1.6" />
        <circle cx="108" cy="62" r="9" fill="#f7f4ee" stroke="#3d5368" strokeWidth="1.6" />
        <path d="M14 26 h30 M14 40 h50" {...s} />
      </g>
      {/* shop */}
      <g transform="translate(880 58)">
        <path d="M0 92 V34 h96 v58 M-6 34 l12 -26 h84 l12 26" {...s} />
        <path d="M8 92 V56 h22 v36 M44 50 h40 v24 H44z" {...s} />
        <rect x="52" y="56" width="6" height="12" fill="#d6a12a" stroke="#3d5368" strokeWidth="1.2" />
        <rect x="64" y="58" width="6" height="10" fill="#d6a12a" stroke="#3d5368" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

/* Photo tile grid with serif overlays (last tile is solid gold CTA) */
export function TileGrid({ tiles, cta }: { tiles: { img: string; label: string; href: string }[]; cta: { label: string; href: string } }) {
  return (
    <div className="grid grid-cols-2 gap-[3px] md:grid-cols-4">
      {tiles.map((t) => (
        <Link key={t.label} href={t.href} className="group relative block aspect-[4/3] overflow-hidden bg-navy">
          <Image src={t.img} alt="" fill sizes="(min-width:768px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-[1.06]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <span className="absolute bottom-4 left-4 right-4 font-serif text-[19px] leading-[1.15] text-white md:bottom-5 md:left-5 md:text-[22px]">
            {t.label}
          </span>
        </Link>
      ))}
      <Link href={cta.href} className="group relative flex aspect-[4/3] items-center justify-between bg-gold p-5 text-navy transition hover:bg-gold-light md:p-7">
        <span className="max-w-[9ch] font-serif text-[24px] leading-[1.1] md:text-[30px]">{cta.label}</span>
        <Arrow className="h-7 w-7 transition group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

/* Photo left, overlapping coloured panel right */
export function SplitPanel({ img, eyebrow, title, body, href, cta }: { img: string; eyebrow: string; title: string; body: string; href: string; cta: string }) {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <h2 className="mb-8 font-serif text-[30px] text-ink md:text-[36px]">{eyebrow}</h2>
      </Container>
      <div className="relative">
        <div className="relative aspect-[16/10] w-full md:w-[62%] md:aspect-[16/11]">
          <Image src={img} alt="" fill sizes="(min-width:768px) 62vw, 100vw" className="object-cover" />
        </div>
        <div className="relative mx-5 -mt-16 bg-taupe p-8 text-white md:absolute md:bottom-[-56px] md:right-0 md:mx-0 md:mt-0 md:w-[58%] md:p-12 md:pl-14">
          <h3 className="font-serif text-[28px] leading-tight md:text-[34px]">{title}</h3>
          <p className="mt-4 max-w-[52ch] text-[15.5px] leading-[1.65] text-white/90">{body}</p>
          <div className="mt-7">
            <GoldButton href={href}>{cta}</GoldButton>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Two image cards with centred serif text and a ringed plus */
export function ImageCards({ cards }: { cards: { img: string; title: string; href: string }[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 md:gap-10">
      {cards.map((c) => (
        <Link key={c.title} href={c.href} className="group relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-navy">
          <Image src={c.img} alt="" fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-[1.05]" />
          <div className="absolute inset-0 bg-black/40 transition group-hover:bg-black/50" />
          <div className="relative text-center text-white">
            <p className="px-6 font-serif text-[24px] leading-tight md:text-[30px]">{c.title}</p>
            <span className="mx-auto mt-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/80 text-[22px] font-light">+</span>
          </div>
        </Link>
      ))}
    </div>
  );
}

const PACKS = [
  { size: "1 L", use: "Retail shelf", pack: "PET bottle, 12 per carton" },
  { size: "3 L", use: "Household", pack: "PET bottle, 6 per carton" },
  { size: "5 L", use: "Family size", pack: "PET bottle, 4 per carton" },
  { size: "20 L", use: "Restaurants & kitchens", pack: "Jerrycan" },
];

export function PackSizes() {
  return (
    <div className="grid grid-cols-2 border-t border-line md:grid-cols-4">
      {PACKS.map((p, i) => (
        <div key={p.size} className={`border-b border-line py-8 pr-4 md:py-10 ${i % 4 !== 3 ? "md:border-r md:pr-8" : ""} ${i % 2 === 0 ? "border-r pr-4" : "pl-4 md:pl-8"} md:pl-8 md:first:pl-0`}>
          <p className="font-serif text-[46px] leading-none text-ink md:text-[58px]">{p.size}</p>
          <p className="mt-3 text-[15px] font-semibold text-ink">{p.use}</p>
          <p className="mt-1 text-[14px] text-muted">{p.pack}</p>
        </div>
      ))}
    </div>
  );
}

export function QuoteBand() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white md:py-24">
      <Image src={IMG.fieldBlue} alt="" fill sizes="100vw" className="object-cover opacity-20" />
      <Container className="relative grid items-end gap-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="font-serif text-[34px] leading-[1.1] md:text-[46px]">Buying sunflower oil for your business?</h2>
          <p className="mt-4 max-w-[48ch] text-[16px] leading-relaxed text-white/80">
            Tell us the pack size, quantity and delivery city. We&apos;ll come back to you with price, brand and delivery date.
          </p>
        </div>
        <div className="md:justify-self-end">
          <GoldButton href="/contact/">
            Request a Quote <Arrow />
          </GoldButton>
        </div>
      </Container>
    </section>
  );
}

export function PageIntro({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="py-16 md:py-24">
      <Container className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:gap-16">
        <h2 className="font-serif text-[34px] leading-[1.08] text-ink md:text-[48px]">{title}</h2>
        <div className="space-y-5 text-[17px] leading-[1.7] text-muted">{children}</div>
      </Container>
    </section>
  );
}
