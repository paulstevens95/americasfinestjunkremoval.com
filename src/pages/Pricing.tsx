import { BeforeAfter } from "../components/BeforeAfter";
import { Buttons } from "../components/Buttons";
import { Cta } from "../components/Cta";
import { Faqs } from "../components/Faqs";
import { Intro } from "../components/Intro";
import { Loads } from "../components/Loads";
import { PriceTable } from "../components/PriceTable";
import { business } from "../data/business";
import { militaryDiscount, price, tables } from "../data/prices";
import type { Faq, PageMeta } from "../types";

export const meta: PageMeta = {
  path: "/pricing.html",
  title: `Junk Removal Prices in San Diego | From ${price.minimum}`,
  description: `San Diego junk removal prices. ${price.minimum} minimum, ${price.quarter} quarter trailer, ${price.half} half, ${price.full} full. Flat prices for mattresses, sofas, TVs, appliances, and hot tubs.`,
};

const faqs: Faq[] = [
  { q: "Is there a minimum charge?", a: `Yes, ${price.minimum} per pickup. Items listed under ${price.minimum} are add-on prices for when we're already picking up something else.` },
  { q: "What if my load is between two sizes?", a: `Text a photo to ${business.phone} and we'll give you a price for it.` },
  { q: "How big is the trailer?", a: "A full load is 16 cubic yards. A half load is 8 and a quarter load is 4." },
  { q: "Do you offer a military discount?", a: `Yes. Active duty and veteran military get ${militaryDiscount} off.` },
  { q: "How can I pay?", a: "Cash, check, Venmo, PayPal, or credit card." },
];

export default function Pricing() {
  return (
    <>
      <Intro
        title="Junk removal prices in San Diego"
        lede={`Pickups start at ${price.minimum}. Bigger jobs are priced by how much of our 16 cubic yard trailer you fill. Active duty and veteran military get ${militaryDiscount} off.`}
      >
        <Buttons />
      </Intro>
      <section className="wrap">
        <h2>Price by trailer load</h2>
        <Loads />
      </section>
      <section className="wrap">
        <h2>What each size looks like</h2>
        <div className="thirds">
          <BeforeAfter name="quarter" alt="a wicker table, crates, and small household items in a driveway" caption={`Quarter trailer, ${price.quarter}. A small pile of household items.`} />
          <BeforeAfter name="half" alt="boxes and packing waste piled beside a garage" caption={`Half trailer, ${price.half}. A driveway corner full of boxes and bags.`} />
          <BeforeAfter name="full" alt="chairs, a mattress, and furniture covering a patio" caption={`Full trailer, ${price.full}. A large household cleanout.`} />
        </div>
      </section>
      <section className="wrap">
        <h2>Prices by item</h2>
        <p>One or two things to get rid of? These are flat prices, with a {price.minimum} minimum per pickup.</p>
        <div className="tables">
          <PriceTable table={tables.single} />
          <PriceTable table={tables.mattress} />
          <PriceTable table={tables.tv} />
          <PriceTable table={tables.electronics} />
          <PriceTable table={tables.appliances} />
          <PriceTable table={tables.hotTub} />
        </div>
      </section>
      <div className="wrap narrow"><Faqs faqs={faqs} /></div>
      <Cta />
    </>
  );
}
