import Link from "next/link";
import { NAV, SITE } from "@/lib/site";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="bg-navy-deep text-white/75">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 md:grid-cols-[1.5fr_1fr_1fr] md:px-10">
        <div>
          <Logo className="text-white" />
          <p className="mt-5 max-w-[34ch] text-[14.5px] leading-relaxed">
            Importer and wholesale supplier of refined sunflower oil for Ethiopia.
          </p>
        </div>
        <div>
          <p className="mb-4 text-[11px] font-semibold tracking-[0.24em] text-gold-light">COMPANY</p>
          <ul className="space-y-2 text-[14.5px]">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-4 text-[11px] font-semibold tracking-[0.24em] text-gold-light">ENQUIRIES</p>
          <ul className="space-y-2 text-[14.5px]">
            <li>
              <Link href="/contact/" className="hover:text-white">
                Request a quote
              </Link>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="hover:text-white">
                {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-3 px-5 py-6 text-[13px] text-white/50 md:px-10">
          <span>© 2026 Amirak Trading. All rights reserved.</span>
          <span>Photography: Unsplash</span>
        </div>
      </div>
    </footer>
  );
}
