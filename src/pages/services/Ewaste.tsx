import { ServiceLayout } from "../../components/ServiceLayout";
import { business } from "../../data/business";
import { price, tables } from "../../data/prices";
import type { PageMeta } from "../../types";

export const meta: PageMeta = {
  path: "/electronics-removal",
  title: `TV and E-Waste Removal in San Diego | From ${price.tvSmall}`,
  description: `TV and electronics removal in San Diego and El Cajon. TVs ${price.tvSmall} to ${price.tvTube}, computers ${price.computer}. See prices and what we can't take, or text ${business.phone}.`,
  service: {
    name: "TV and e-waste removal in San Diego",
    type: "TVs and e-waste",
    description: `We remove TVs for ${price.tvSmall} to ${price.tvTube}, depending on size and type. Computers, monitors, and printers can be added to a pickup, starting at ${price.laptop} each.`,
  },
};

export default function Ewaste() {
  return (
    <ServiceLayout
      meta={meta}
      tables={[tables.tv, tables.electronics]}
      related={["/appliance-removal", "/furniture-removal", "/junk-removal"]}
      faqs={[
        { q: "Do you take old tube TVs?", a: `Yes. Tube and projection TVs are ${price.tvTube}.` },
        { q: "Can you take a TV off the wall?", a: `Yes. Removing the wall mount adds ${price.tvMount}.` },
        { q: "Can I have just a laptop or monitor picked up?", a: `Yes, but the ${price.minimum} minimum applies. Electronics under ${price.minimum} are priced as add-ons to a larger pickup.` },
      ]}
    >
      <div className="cant">
        <h2>Electronics we can't take</h2>
        <ul>
          <li>Loose batteries, including lithium and lead-acid</li>
          <li>Fluorescent light bulbs</li>
        </ul>
      </div>
      <h2>Before we pick up a computer</h2>
      <p>Back up your files and erase the drive, or remove it. We don't wipe data.</p>
    </ServiceLayout>
  );
}
