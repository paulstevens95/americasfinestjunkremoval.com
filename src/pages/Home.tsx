import { BeforeAfter } from "../components/BeforeAfter";
import { Buttons } from "../components/Buttons";
import { Cta } from "../components/Cta";
import { Faqs } from "../components/Faqs";
import { Loads } from "../components/Loads";
import { Reviews } from "../components/Reviews";
import { ServiceList } from "../components/ServiceList";
import { business } from "../data/business";
import { militaryDiscount, price } from "../data/prices";
import type { Faq, PageMeta } from "../types";

export const meta: PageMeta = {
  path: "/",
  title: "Junk Removal in San Diego and El Cajon | America's Finest",
  description: `Family-owned junk removal in San Diego and El Cajon. Pickups from ${price.minimum}, full trailer ${price.full}. We do the lifting. Call or text ${business.phone} for a free quote.`,
};

const topReviews = business.reviews[0];

const faqs: Faq[] = [
  {
    q: "How much does junk removal cost in San Diego?",
    a: <>We charge {price.minimum} minimum, {price.quarter} for a quarter trailer, {price.half} for a half trailer, and {price.full} for a full 16 cubic yard trailer. Many single items have a flat price. <a href="/pricing.html">See all prices</a></>,
  },
  { q: "Do I need to move anything outside?", a: "No. We carry items out of your house, garage, or yard and load them ourselves. You only need to point." },
  { q: "What can't you take?", a: <>We can't take batteries, fluorescent bulbs, liquid hazardous waste, or most other hazardous waste. <a href="/whatwetake.html">See what we take</a></> },
  { q: "When are you open?", a: `${business.hours.text}. We're closed on Sunday.` },
  { q: "How do I get a quote?", a: `Call or text ${business.phone}. A photo of the pile is the quickest way to describe it. Quotes are free.` },
];

export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div>
          <h1>Junk removal in San Diego and El Cajon</h1>
          <p className="lede">We're a small family business that hauls away furniture, appliances, and everything else you want gone. You point, we do the lifting. Pickups start at {price.minimum}.</p>
          <Buttons />
          <p className="rating"><a href="#reviews">{topReviews.rating} stars from {topReviews.count} {topReviews.site} reviews</a></p>
        </div>
        <img
          src="/images/photos/hero-800.webp"
          srcSet="/images/photos/hero-800.webp 800w, /images/photos/hero-1600.webp 1600w"
          sizes="(min-width: 1000px) 560px, 100vw"
          alt="Our dump trailer loaded with boxes and old cabinets outside a San Diego home"
          width={1600}
          height={843}
          fetchPriority="high"
        />
      </section>

      <section className="wrap">
        <h2>Pay for the space you use</h2>
        <Loads />
        <p className="note">Small job? The minimum is {price.minimum}. Active duty and veteran military get {militaryDiscount} off. <a href="/pricing.html">See prices for single items</a></p>
      </section>

      <section className="wrap">
        <h2>What do you need gone?</h2>
        <ServiceList />
        <p className="note">Grills, playsets, gym equipment, and scrap metal too. <a href="/whatwetake.html">See everything we take</a></p>
      </section>

      <section className="wrap halves">
        <BeforeAfter name="half" alt="boxes and packing waste piled beside a garage" caption={`This half-trailer job cost ${price.half}.`} />
        <div>
          <h2>How it works</h2>
          <ol className="steps">
            <li><strong>Tell us what you have.</strong> Call, text a photo, or book a time online.</li>
            <li><strong>Get a price.</strong> It's based on the item, or on how much of the trailer you fill.</li>
            <li><strong>We load it and haul it away.</strong> Nothing needs to be moved outside first.</li>
          </ol>
        </div>
      </section>

      <Reviews />

      <section className="wrap halves top-aligned">
        <div>
          <h2>Where we work</h2>
          <p>We're based in {business.city} and pick up within {business.radiusMiles} miles, including San Diego, La Mesa, Santee, Lakeside, Spring Valley, and Chula Vista. <a href="/about.html">See our service area</a></p>
        </div>
        <Faqs faqs={faqs} />
      </section>
      <Cta />
    </>
  );
}
