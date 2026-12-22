import { BeforeAfter } from "../components/BeforeAfter";
import { Cta } from "../components/Cta";
import { Faqs } from "../components/Faqs";
import { Loads } from "../components/Loads";
import { ServiceList } from "../components/ServiceList";
import { business } from "../data/business";
import { price } from "../data/prices";
import type { Faq, PageMeta } from "../types";

export const meta: PageMeta = {
  path: "/",
  title: "Junk Removal in San Diego and El Cajon | America's Finest",
  description: `Junk removal in San Diego and El Cajon, from single items to full cleanouts. Pickups start at ${price.minimum} and a full load is ${price.full}. Book online or text ${business.phone}.`,
};

const faqs: Faq[] = [
  { q: "Do I need to move anything outside?", a: "No. We carry everything out of the house, garage, or yard and load it ourselves." },
  { q: "What can't you take?", a: <>Batteries, fluorescent bulbs, liquid hazardous waste, and most other hazardous waste. <a href="/whatwetake.html">See what we take</a></> },
  { q: "When are you open?", a: `${business.hours.text}. We're closed on Sunday.` },
  { q: "How can I pay?", a: `By ${business.payment}.` },
];

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <h1>Junk removal in San{"\u00a0"}Diego and El{"\u00a0"}Cajon</h1>
        <div>
          <p className="lede">From one mattress to a full house. We carry it out, load it, and haul it away. Pickups start at {price.minimum}.</p>
          <div className="btns">
            <a className="btn primary" href="/bookonline.html">Book a pickup</a>
            <a className="btn" href="/pricing.html">See prices</a>
          </div>
        </div>
        <img
          src="/images/photos/rig-900.webp"
          srcSet="/images/photos/rig-900.webp 900w, /images/photos/rig-1800.webp 1800w"
          sizes="(min-width: 1160px) 1120px, 100vw"
          alt="Our gray pickup truck and dump trailer parked on the street"
          width={1800}
          height={615}
          fetchPriority="high"
        />
      </section>

      <section className="wrap">
        <h2>What do you need hauled away?</h2>
        <ServiceList />
        <p className="note">Something else? <a href="/whatwetake.html">See everything we take</a></p>
      </section>

      <section className="wrap">
        <h2>Larger jobs are priced by load</h2>
        <Loads />
        <p className="note"><a href="/pricing.html#load-sizes">See what each size looks like</a></p>
      </section>

      <section className="wrap halves">
        <BeforeAfter name="half" alt="boxes and packing waste piled beside a garage" caption={`A half load, ${price.half}.`} />
        <div>
          <h2>How it works</h2>
          <ol className="steps">
            <li><strong>Book a time online,</strong> or text us a photo if you want a price first.</li>
            <li><strong>We come to you</strong> and carry everything out. {business.owner}, the owner, is at every pickup.</li>
            <li><strong>We load it and haul it away.</strong></li>
          </ol>
        </div>
      </section>

      <section className="wrap halves top-aligned">
        <div>
          <h2>Where we work</h2>
          <p>We're based in {business.city} and pick up across San Diego, East County, and the South Bay. <a href="/about.html">See the full service area</a></p>
        </div>
        <Faqs faqs={faqs} />
      </section>
      <Cta />
    </>
  );
}
