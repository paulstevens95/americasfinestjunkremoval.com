import { Cta } from "../components/Cta";
import { Intro } from "../components/Intro";
import { business } from "../data/business";
import { militaryDiscount } from "../data/prices";
import type { PageMeta } from "../types";

export const meta: PageMeta = {
  path: "/about.html",
  title: "About Us and Service Area | El Cajon Junk Removal",
  description: "America's Finest Junk Removal is a family business in El Cajon. The owner comes to every pickup in San Diego, La Mesa, Santee, Chula Vista, and nearby.",
};

export default function About() {
  const [yelp, google] = business.reviews;
  return (
    <>
      <Intro
        title="A family business in El Cajon"
        lede="America's Finest Junk Removal is small and local. We pick up from homes and businesses across San Diego, East County, and the South Bay."
      />
      <section className="wrap halves top-aligned">
        <div className="prose">
          <h2>Who you'll meet</h2>
          <div className="owner">
            <img src="/images/photos/paul.webp" alt={`${business.owner}, owner of ${business.name}`} width={400} height={400} />
            <p>{business.owner} owns the business and comes to every pickup in person, sometimes with help.</p>
          </div>
          <h2>Service area</h2>
          <p>We usually work within {business.radiusMiles} miles of {business.city}, including:</p>
          <ul className="columns">{business.cities.map((c) => <li key={c}>{c}</li>)}</ul>
          <p>A little farther out? <a href={`sms:${business.phoneLink}`}>Text us your ZIP code</a> and we'll let you know.</p>
        </div>
        <div>
          <h2>Good to know</h2>
          <dl className="facts">
            <div><dt>Hours</dt><dd>{business.hours.text}</dd></div>
            <div><dt>Phone</dt><dd><a href={`tel:${business.phoneLink}`}>{business.phone}</a>, call or text</dd></div>
            <div><dt>Payment</dt><dd>Cash, check, Venmo, PayPal, or credit card</dd></div>
            <div><dt>Military</dt><dd>{militaryDiscount} off for active duty and veterans</dd></div>
            <div><dt>Reviews</dt><dd><a href={yelp.url}>{yelp.site}</a> and <a href={google.url}>{google.site}</a></dd></div>
          </dl>
        </div>
      </section>
      <div className="wrap spaced">
        <img className="photo" src="/images/photos/hero-800.webp" srcSet="/images/photos/hero-800.webp 800w, /images/photos/hero-1600.webp 1600w" sizes="(min-width: 1160px) 1120px, 100vw" alt="Our dump trailer loaded with boxes and old cabinets outside a San Diego home" width={1600} height={843} loading="lazy" />
      </div>
      <Cta />
    </>
  );
}
