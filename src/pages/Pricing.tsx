import { BeforeAfter } from "../components/BeforeAfter";
import { Cta } from "../components/Cta";
import { Faqs } from "../components/Faqs";
import { Intro } from "../components/Intro";
import { Loads } from "../components/Loads";
import { PriceTable, tableId } from "../components/PriceTable";
import { business } from "../data/business";
import { militaryDiscount, price, tables } from "../data/prices";
import type { Faq, PageMeta } from "../types";

export const meta: PageMeta = {
  path: "/pricing.html",
  title: `Junk Removal Prices in San Diego | From ${price.minimum}`,
  description: `San Diego junk removal prices. ${price.minimum} minimum, ${price.quarter} quarter load, ${price.half} half, ${price.full} full. Prices for mattresses, sofas, TVs, appliances, and hot tubs.`,
};

const itemTables = [
  { label: "Furniture", table: tables.sofas },
  { label: "Mattresses", table: tables.mattress },
  { label: "TVs", table: tables.tv },
  { label: "Electronics", table: tables.electronics },
  { label: "Appliances", table: tables.appliances },
  { label: "Hot tubs", table: tables.hotTub },
];

const faqs: Faq[] = [
  { q: "Why are some items listed under the minimum?", a: `The minimum is ${price.minimum} per pickup. Items under ${price.minimum} are add-on prices for when we're already picking up something else.` },
  { q: "What if my load is between two sizes?", a: `Three quarters of the trailer is about ${price.threeQuarter}. For anything else, text a photo to ${business.phone} and we'll give you a price.` },
  { q: "How big is the trailer?", a: "It holds 16 cubic yards. A half load is 8 and a quarter load is 4." },
  { q: "Is there a military discount?", a: `Yes. Active duty and veteran military get ${militaryDiscount} off.` },
  { q: "How can I pay?", a: `By ${business.payment}.` },
];

export default function Pricing() {
  return (
    <>
      <Intro
        title="Junk removal prices in San Diego"
        lede={`Single items have their own prices. Larger jobs are priced by how much of our trailer you fill. The minimum for any pickup is ${price.minimum}.`}
      >
        <nav className="jump" aria-label="Prices on this page"><a href="#load-sizes">Loads</a>{itemTables.map(({ label, table }) => <a key={label} href={`#${tableId(table)}`}>{label}</a>)}</nav>
      </Intro>
      <section className="wrap" id="load-sizes">
        <h2>Price by load</h2>
        <Loads />
        <div className="thirds">
          <BeforeAfter name="quarter" alt="a wicker table, crates, and small household items in a driveway" caption="Quarter load: a small pile of household items." />
          <BeforeAfter name="half" alt="boxes and packing waste piled beside a garage" caption="Half load: a driveway corner full of boxes and bags." />
          <BeforeAfter name="full" alt="chairs, a mattress, and furniture covering a patio" caption="Full load: a large household cleanout." />
        </div>
      </section>
      <section className="wrap">
        <h2>Price by item</h2>
        <p>Where there's a range, the price depends on size and how hard it is to reach.</p>
        <div className="tables">
          {itemTables.map(({ label, table }) => <PriceTable key={label} table={table} />)}
        </div>
      </section>
      <div className="wrap narrow"><Faqs faqs={faqs} /></div>
      <Cta />
    </>
  );
}
