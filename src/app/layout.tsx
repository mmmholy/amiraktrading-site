import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/sites/amirak/header";
import { SiteFooter } from "@/components/sites/amirak/footer";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  title: { default: "Amirak Trading | Sunflower Oil Importer for Ethiopia", template: "%s | Amirak Trading" },
  description:
    "Amirak Trading imports refined sunflower oil in 1 L, 3 L, 5 L and 20 L packs and supplies retailers, distributors and food-service businesses across Ethiopia.",
  openGraph: { type: "website", siteName: "Amirak Trading" },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="antialiased">
      <body className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
