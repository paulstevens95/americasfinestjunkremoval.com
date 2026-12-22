import { ServiceLayout } from "../../components/ServiceLayout";
import { business } from "../../data/business";
import { price, tables } from "../../data/prices";
import type { PageMeta } from "../../types";

export const meta: PageMeta = {
  path: "/mattress.html",
  title: `Mattress Removal in San Diego | ${price.mattressTwin} to ${price.mattressKing}`,
  description: `Mattress removal in San Diego and El Cajon. Twin ${price.mattressTwin}, full or queen ${price.mattressQueen}, king ${price.mattressKing}. We carry it out of the bedroom. Book online or text ${business.phone}.`,
  service: {
    name: "Mattress removal in San Diego",
    type: "Mattresses",
    description: `We remove mattresses for ${price.mattressTwin} to ${price.mattressKing}, depending on size. A twin is ${price.mattressTwin}, a full or queen is ${price.mattressQueen}, and a king or California king is ${price.mattressKing}.`,
  },
};

export default function Mattress() {
  return (
    <ServiceLayout
      meta={meta}
      tables={[tables.mattress]}
      bookUrl={`${business.bookingUrl}/mattress`}
      photo={{ file: "mattress-pickup.webp", alt: "Two mattresses and a small desk loaded in our pickup truck" }}
      related={["/furniture.html", "/junk.html", "/appliances.html"]}
      faqs={[
        { q: "How much does it cost to have a queen mattress removed?", a: `A queen mattress is ${price.mattressQueen}.` },
        { q: "Do you take box springs?", a: `Yes, in every size. A box spring is ${price.boxSpring} when it goes with a mattress.` },
        { q: "Can you take the bed frame too?", a: `Yes. With a mattress, a metal frame is ${price.bedFrameMetal} and a wood frame is ${price.bedFrameWood}. We also take headboards, platform beds, and adjustable bases.` },
      ]}
    >
      <h2>Bedding we take</h2>
      <ul>
        <li>Mattresses of any type, including foam and innerspring</li>
        <li>Box springs and foundations</li>
        <li>Bed frames, headboards, and footboards</li>
        <li>Platform beds and adjustable bases</li>
        <li>Mattress toppers, pillows, and linens</li>
      </ul>
      <h2>Replacing your mattress?</h2>
      <p>Book your pickup for the day the new one arrives. We carry the old mattress out of the bedroom, so you don't have to store it in the garage or hallway.</p>
    </ServiceLayout>
  );
}
