import { ServiceLayout } from "../../components/ServiceLayout";
import { business } from "../../data/business";
import { price } from "../../data/prices";
import type { PageMeta } from "../../types";

export const meta: PageMeta = {
  path: "/yard-waste-removal",
  title: `Yard Waste Removal in San Diego | From ${price.quarter} a Load`,
  description: `Yard waste removal in San Diego and El Cajon. Branches, leaves, stumps, sod, and dirt. Quarter load ${price.quarter}, half ${price.half}, full ${price.full}. ${price.minimum} minimum.`,
  service: {
    name: "Yard waste removal in San Diego",
    type: "Yard waste",
    description: `We haul branches, leaves, clippings, stumps, and other yard debris. Loads cost ${price.quarter} for a quarter load, ${price.half} for a half, and ${price.full} for a full 16 cubic yards.`,
  },
};

export default function Yard() {
  return (
    <ServiceLayout
      meta={meta}
      bookUrl="/book-online#general-junk-pickup"
      priceNote={`There's a ${price.minimum} minimum per pickup.`}
      photo={{ file: "yard-dirt-trailer.webp", alt: "A wheelbarrow of dirt next to our trailer with its loading ramp down" }}
      related={["/construction-debris-removal", "/junk-removal", "/hot-tub-removal"]}
      faqs={[
        { q: "Do I need to bag the leaves and branches?", a: "No. We can load loose piles." },
        { q: "Do you take dirt and sod?", a: `Yes, in limited amounts because of the weight. Text a photo to ${business.phone} so we can check.` },
        { q: "Do you take old playsets and trampolines?", a: <>Yes, and we take them apart. <a href="/what-we-take#playsets">See what else we haul</a></> },
      ]}
    >
      <h2>Yard waste we take</h2>
      <ul>
        <li>Branches, limbs, and stumps</li>
        <li>Leaves, weeds, and grass clippings</li>
        <li>Hedge and bush trimmings</li>
        <li>Old mulch and wood chips</li>
        <li>Sod and dirt, in limited amounts</li>
      </ul>
      <h2>Getting an accurate quote</h2>
      <p>Text a photo with something for scale, such as a trash can or a person. Let us know if the pile is in a backyard and how wide the gate is.</p>
    </ServiceLayout>
  );
}
