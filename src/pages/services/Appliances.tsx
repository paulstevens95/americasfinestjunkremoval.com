import { ServiceLayout } from "../../components/ServiceLayout";
import { business } from "../../data/business";
import { price, tables } from "../../data/prices";
import type { PageMeta } from "../../types";

export const meta: PageMeta = {
  path: "/appliance-removal",
  title: "Appliance and Refrigerator Removal in San Diego",
  description: `Appliance removal in San Diego and El Cajon. Refrigerators ${price.fridge}, washers and dryers ${price.washer}. We do the lifting. Call or text ${business.phone}.`,
  service: {
    name: "Appliance and refrigerator removal in San Diego",
    type: "Appliances and fridges",
    description: `We remove refrigerators and freezers for ${price.fridge}, and washers or dryers for ${price.washer} each. Final price depends on size and access.`,
  },
};

export default function Appliances() {
  return (
    <ServiceLayout
      meta={meta}
      tables={[tables.appliances]}
      related={["/electronics-removal", "/furniture-removal", "/construction-debris-removal"]}
      faqs={[
        { q: "How much does refrigerator removal cost?", a: `A refrigerator or freezer costs ${price.fridge}. Text a photo to ${business.phone} for an exact price.` },
        { q: "Can I have just one small appliance picked up?", a: `Yes, but the ${price.minimum} minimum applies. Prices under ${price.minimum} are for adding an item to a larger pickup.` },
        { q: "Do you take appliances that don't work?", a: "Yes, working or not." },
      ]}
    >
      <h2>Fridges and freezers we take</h2>
      <ul>
        <li>Full-size and mini fridges</li>
        <li>Upright, chest, and deep freezers</li>
        <li>Wine coolers and beverage fridges</li>
        <li>Commercial refrigerators and display cases</li>
      </ul>
      <h2>Before we arrive</h2>
      <p>Take out any food you want to keep. If an appliance is still connected to gas, water, or hardwired power, tell us when you ask for a quote.</p>
    </ServiceLayout>
  );
}
