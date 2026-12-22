import { ServiceLayout } from "../../components/ServiceLayout";
import { business } from "../../data/business";
import { price, tables } from "../../data/prices";
import type { PageMeta } from "../../types";

export const meta: PageMeta = {
  path: "/furniture-removal",
  title: `Couch and Furniture Removal in San Diego | From ${price.minimum}`,
  description: `Couch and furniture removal in San Diego and El Cajon. Sofas ${price.sofa} to ${price.sofaLarge}, sectionals ${price.sectional}, dressers ${price.furniture}, quarter load ${price.quarter}. We carry it out for you. Call or text ${business.phone}.`,
  service: {
    name: "Couch and furniture removal in San Diego",
    type: "Furniture and couches",
    description: `We remove couches, beds, dressers, tables, and other furniture from anywhere in your home. A sofa costs ${price.sofa} to ${price.sofaLarge} depending on size, a sectional costs ${price.sectional}, and a quarter load of mixed furniture costs ${price.quarter}.`,
  },
};

export default function Furniture() {
  return (
    <ServiceLayout
      meta={meta}
      tables={[tables.furniture]}
      priceNote={`There's a ${price.minimum} minimum per pickup. For pieces that aren't listed, text a photo for a price.`}
      photo={{ file: "furniture-trailer.webp", alt: "Our dump trailer filled above the rails with furniture and mattresses" }}
      related={["/mattress-removal", "/appliance-removal", "/junk-removal"]}
      faqs={[
        { q: "How much does it cost to remove a couch?", a: `A sofa up to 84 inches is ${price.sofa}. A larger sofa or one with recliners is ${price.sofaLarge}, and a sectional is ${price.sectional}.` },
        { q: "Will you take furniture that's broken or stained?", a: "Yes. Condition doesn't matter." },
        { q: "Do you take office furniture?", a: "Yes, including desks, chairs, shelving, and full office cleanouts." },
      ]}
    >
      <h2>Furniture we take</h2>
      <ul>
        <li>Sofas, sectionals, loveseats, recliners, and futons</li>
        <li>Bed frames, headboards, dressers, and nightstands</li>
        <li>Dining tables, chairs, hutches, and china cabinets</li>
        <li>Desks, bookcases, and office chairs</li>
        <li>TV stands and entertainment centers</li>
        <li>Cribs and changing tables</li>
        <li>Patio furniture</li>
      </ul>
      <h2>Getting it out of the house</h2>
      <p>Leave it where it is. When you ask for a quote, tell us about stairs, tight doorways, or anything that has to come apart, so we arrive ready for it.</p>
    </ServiceLayout>
  );
}
