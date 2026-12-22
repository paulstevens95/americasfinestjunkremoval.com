import { ServiceLayout } from "../../components/ServiceLayout";
import { business } from "../../data/business";
import { price, tables } from "../../data/prices";
import type { PageMeta } from "../../types";

export const meta: PageMeta = {
  path: "/hot-tub-removal",
  title: `Hot Tub Removal in San Diego | From ${price.hotTub}`,
  description: `Hot tub removal in San Diego and El Cajon from ${price.hotTub}. Draining and disconnecting available. We break it down and haul it away. Text ${business.phone}.`,
  service: {
    name: "Hot tub removal in San Diego",
    type: "Hot tubs",
    description: `Hot tub removal costs ${price.hotTub} if the tub is empty and disconnected. We can also disconnect it for ${price.hotTubDisconnect} and drain it for ${price.hotTubDrain}, for a total of ${price.hotTubTotal}.`,
  },
};

export default function HotTub() {
  return (
    <ServiceLayout
      meta={meta}
      tables={[tables.hotTub]}
      priceNote=""
      related={["/construction-debris-removal", "/yard-waste-removal", "/junk-removal"]}
      faqs={[
        { q: "How much does it cost to remove a hot tub?", a: `It's ${price.hotTub} for an empty, disconnected tub. Add ${price.hotTubDisconnect} to disconnect it and ${price.hotTubDrain} to drain it.` },
        { q: "How can I lower the cost?", a: "Drain the tub and have it disconnected before we arrive, so you only pay for the removal." },
        { q: "Do you cut the tub up?", a: "If it won't come out in one piece, yes. We break it down on site and haul away the parts." },
      ]}
    >
      <h2>How we remove it</h2>
      <ol>
        <li>Drain and disconnect the tub, if you haven't already.</li>
        <li>Break it down if it can't be moved whole.</li>
        <li>Carry it out and load it into the trailer.</li>
      </ol>
      <h2>What to send us for a quote</h2>
      <p>Text a photo of the tub and one of the path to the street. Mention gates, stairs, decks, or slopes between the two.</p>
    </ServiceLayout>
  );
}
