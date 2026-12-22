import { price } from "./prices";

export interface NavItem {
  title: string;
  path: string;
}

export interface ServiceItem extends NavItem {
  price: string;
}

export const mainNav: NavItem[] = [
  { title: "Home", path: "/" },
  { title: "Pricing", path: "/pricing.html" },
  { title: "What we take", path: "/whatwetake.html" },
  { title: "Book a pickup", path: "/bookonline.html" },
  { title: "About and service area", path: "/about.html" },
];

export const services: ServiceItem[] = [
  { title: "Furniture and couches", path: "/furniture.html", price: `Sofas ${price.sofa}–${price.sofaLarge}` },
  { title: "Mattresses", path: "/mattress.html", price: `${price.mattressTwin}–${price.mattressKing}` },
  { title: "Appliances and fridges", path: "/appliances.html", price: `Fridges ${price.fridge}` },
  { title: "TVs and e-waste", path: "/ewaste.html", price: `TVs from ${price.tvSmall}` },
  { title: "Hot tubs", path: "/hot-tub.html", price: `From ${price.hotTub}` },
  { title: "Construction debris", path: "/construction.html", price: `Loads from ${price.quarter}` },
  { title: "Yard waste", path: "/yard.html", price: `Loads from ${price.quarter}` },
  { title: "Junk and cleanouts", path: "/junk.html", price: `Loads from ${price.quarter}` },
];
