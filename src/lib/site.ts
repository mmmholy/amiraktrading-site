export const SITE = {
  name: "Amirak Trading",
  domain: "https://amiraktrading.com",
  email: "info@amiraktrading.com",
  formEndpoint: "https://formsubmit.co/ajax/info@amiraktrading.com",
};

export const NAV = [
  { href: "/sunflower-oil/", label: "Sunflower Oil" },
  { href: "/supply/", label: "Supply & Delivery" },
  { href: "/about/", label: "About Us" },
  { href: "/contact/", label: "Contact" },
];

/** Unsplash photos (free commercial licence). w/q params resize on Unsplash's CDN. */
const u = (id: string, w = 1800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

export const IMG = {
  heroField: u("photo-1786658054271-e6885f2cab30", 2400),
  fieldBlue: u("photo-1535222830855-fd60aca7e065"),
  fieldClose: u("photo-1516757932457-9233f965b8d8", 1200),
  seeds: u("photo-1635843111961-06c71c3ed8cf", 1000),
  frying: u("photo-1518207429941-5b17e09f4d86", 1000),
  market: u("photo-1778079247396-9c0e01c83c8b", 1000),
  warehouse: u("photo-1672552226380-486fe900b322", 1000),
  ship: u("photo-1578575437130-527eed3abbec", 1600),
  containers: u("photo-1678182451047-196f22a4143e", 1600),
  shipSea: u("photo-1605745341112-85968b19335b", 1600),
};
