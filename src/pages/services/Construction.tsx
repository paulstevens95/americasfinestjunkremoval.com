import { ServiceLayout } from "../../components/ServiceLayout";
import { business } from "../../data/business";
import { price } from "../../data/prices";
import type { PageMeta } from "../../types";

export const meta: PageMeta = {
  path: "/construction-debris-removal",
  title: `Construction Debris Removal in San Diego | From ${price.quarter}`,
  description: `Construction debris and carpet removal in San Diego and El Cajon. Quarter load ${price.quarter}, half ${price.half}, full ${price.full}. For homeowners and contractors.`,
  service: {
    name: "Construction debris and carpet removal in San Diego",
    type: "Construction debris",
    description: `We haul drywall, lumber, tile, carpet, cabinets, and other remodeling debris. Loads cost ${price.quarter} for a quarter load, ${price.half} for a half, and ${price.full} for a full 16 cubic yards.`,
  },
};

export default function Construction() {
  return (
    <ServiceLayout
      meta={meta}
      bookUrl="/book-online#general-junk-pickup"
      priceNote={`There's a ${price.minimum} minimum per pickup.`}
      photo={{ file: "construction-debris.webp", alt: "A pile of old fence boards, scrap wood, and a grill in a backyard" }}
      related={["/yard-waste-removal", "/junk-removal", "/appliance-removal"]}
      faqs={[
        { q: "Do you take concrete, brick, and dirt?", a: `Yes, in limited amounts because of the weight. Text a photo to ${business.phone} so we can check.` },
        { q: "Do you take old carpet?", a: "Yes. We take carpet, padding, rugs, vinyl, laminate, and damaged hardwood." },
        { q: "Do you work with contractors?", a: "Yes. We haul for contractors and homeowners." },
      ]}
    >
      <h2>Debris we take</h2>
      <ul>
        <li>Drywall, plaster, and insulation</li>
        <li>Lumber, trim, doors, and fencing</li>
        <li>Cabinets, countertops, and vanities</li>
        <li>Sinks, toilets, and light fixtures</li>
        <li>Tile, brick, stone, and small amounts of concrete</li>
        <li>Roofing, windows, metal studs, pipe, and ducting</li>
        <li>Paint cans, if they're empty and dried out</li>
      </ul>
      <h2 id="carpet">Carpet and flooring</h2>
      <p>We take wall-to-wall carpet, padding, area rugs, carpet tile, vinyl, laminate, hardwood, and rubber gym flooring. Water-damaged carpet is fine too.</p>
    </ServiceLayout>
  );
}
