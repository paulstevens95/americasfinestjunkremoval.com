import { Buttons } from "../components/Buttons";
import { Cta } from "../components/Cta";
import { Faqs } from "../components/Faqs";
import { Intro } from "../components/Intro";
import { business } from "../data/business";
import { militaryDiscount } from "../data/prices";
import type { Faq, PageMeta } from "../types";

export const meta: PageMeta = {
  path: "/about.html",
  title: "About Us and Service Area | El Cajon Junk Removal",
  description: "America's Finest Junk Removal is a small family business in El Cajon. We pick up within 25 miles, including San Diego, La Mesa, Santee, and Chula Vista.",
};

const faqs: Faq[] = [
  { q: "Do you serve all of San Diego County?", a: `We pick up within ${business.radiusMiles} miles of El Cajon. That covers most of the city of San Diego, East County, and the South Bay. If you're farther out, call or text and ask.` },
  { q: "Do you give free quotes?", a: `Yes. Call or text ${business.phone}.` },
];

export default function About() {
  return (
    <>
      <Intro
        title="A family junk removal business in El Cajon"
        lede={`America's Finest Junk Removal is a small family business based in El Cajon. We haul junk from homes and businesses within ${business.radiusMiles} miles, and no job is too large or too small.`}
      >
        <Buttons />
      </Intro>
      <div className="wrap">
        <img className="photo" src="/images/photos/truck-and-trailer.webp" alt="Our gray pickup truck and dump trailer parked on the street" width={1000} height={341} />
      </div>
      <section className="wrap halves top-aligned">
        <div className="prose">
          <h2>Where we pick up</h2>
          <p>Our service area is a {business.radiusMiles} mile radius around {business.city}. That includes:</p>
          <ul className="columns">{business.cities.map((c) => <li key={c}>{c}</li>)}</ul>
          <p>Not on the list? Text us your ZIP code and we'll let you know.</p>
        </div>
        <div className="prose">
          <h2>What to expect</h2>
          <ul>
            <li>We do the lifting and loading.</li>
            <li>Our prices are <a href="/pricing.html">posted online</a>.</li>
            <li>Active duty and veteran military get {militaryDiscount} off.</li>
            <li>We're open {business.hours.text}, and closed on Sunday.</li>
            <li>You can pay by {business.payment}.</li>
          </ul>
          <Faqs faqs={faqs} />
        </div>
      </section>
      <Cta />
    </>
  );
}
