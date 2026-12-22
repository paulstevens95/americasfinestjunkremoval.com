import { ServiceLayout } from "../../components/ServiceLayout";
import { business } from "../../data/business";
import { price } from "../../data/prices";
import type { PageMeta } from "../../types";

export const meta: PageMeta = {
  path: "/junk-removal",
  title: `Junk Hauling and Cleanouts in San Diego | From ${price.minimum}`,
  description: `Garage, estate, rental, and storage cleanouts in San Diego and El Cajon. Quarter load ${price.quarter}, half ${price.half}, full ${price.full}. Call or text ${business.phone}.`,
  service: {
    name: "Junk hauling and cleanouts in San Diego",
    type: "Junk and cleanouts",
    description: `We clear garages, rentals, estates, storage units, and offices, and haul extra household trash. Loads cost ${price.quarter} for a quarter load, ${price.half} for a half, and ${price.full} for a full 16 cubic yards.`,
  },
};

export default function Junk() {
  return (
    <ServiceLayout
      meta={meta}
      bookUrl="/book-online#general-junk-pickup"
      priceNote={`There's a ${price.minimum} minimum per pickup.`}
      photo={{ file: "junk-pile.webp", alt: "A large pile of boxes, buckets, wood, and bags waiting for pickup in a backyard" }}
      related={["/furniture-removal", "/appliance-removal", "/construction-debris-removal"]}
      faqs={[
        { q: "Do I need to sort or bag everything first?", a: "No. Set aside anything you're keeping and point us to the rest." },
        { q: "Do you take bagged household trash?", a: "Yes, including extra trash after a move, a party, or a missed pickup." },
        { q: "Can you help with a hoarding cleanup?", a: `Yes. Text or call ${business.phone} and tell us what you're dealing with.` },
      ]}
    >
      <h2>Cleanouts we do</h2>
      <ul>
        <li>Garages, sheds, and storage units</li>
        <li>Estates and downsizing</li>
        <li>Rentals, move-outs, and foreclosures</li>
        <li>Offices and shops</li>
      </ul>
      <h2>What we haul</h2>
      <ul>
        <li>Boxes, clothes, books, and toys</li>
        <li>Dishes, decorations, and sporting goods</li>
        <li>Bagged trash and cardboard</li>
        <li>Furniture and appliances</li>
      </ul>
      <p>We can't take batteries, fluorescent bulbs, liquid hazardous waste, or most other hazardous waste. <a href="/what-we-take#cant-take">See the full list</a></p>
    </ServiceLayout>
  );
}
