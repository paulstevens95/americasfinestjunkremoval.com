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
  { title: "Pricing", path: "/pricing" },
  { title: "What we take", path: "/what-we-take" },
  { title: "Book a pickup", path: "/book-online" },
  { title: "About and service area", path: "/about" },
];

export const services: ServiceItem[] = [
  { title: "Furniture and couches", path: "/furniture-removal", price: `Sofas ${price.sofa}–${price.sectional}` },
  { title: "Mattresses", path: "/mattress-removal", price: `${price.mattressTwin}–${price.mattressKing}` },
  { title: "Appliances and fridges", path: "/appliance-removal", price: `Fridges ${price.fridge}` },
  { title: "TVs and e-waste", path: "/electronics-removal", price: `TVs from ${price.tvSmall}` },
  { title: "Hot tubs", path: "/hot-tub-removal", price: `From ${price.hotTub}` },
  { title: "Construction debris", path: "/construction-debris-removal", price: `Loads from ${price.quarter}` },
  { title: "Yard waste", path: "/yard-waste-removal", price: `Loads from ${price.quarter}` },
  { title: "Junk and cleanouts", path: "/junk-removal", price: `Loads from ${price.quarter}` },
];
