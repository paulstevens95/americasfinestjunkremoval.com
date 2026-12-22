import { Buttons } from "../components/Buttons";
import { Cta } from "../components/Cta";
import { Faqs } from "../components/Faqs";
import { Intro } from "../components/Intro";
import { ServiceList } from "../components/ServiceList";
import { business } from "../data/business";
import { price } from "../data/prices";
import type { Faq, PageMeta } from "../types";

export const meta: PageMeta = {
  path: "/whatwetake.html",
  title: "What We Take and Can't Take | San Diego Junk Removal",
  description: "We haul furniture, mattresses, appliances, TVs, hot tubs, debris, yard waste, grills, playsets, and more in San Diego. See what we can't take, too.",
};

const faqs: Faq[] = [
  { q: "Can you take apart large items?", a: "Yes. We dismantle playsets, trampolines, and gym equipment before loading them." },
  { q: "Do you take paint cans?", a: "Only if they're empty and dried out. We can't take liquid paint or any other liquid hazardous waste." },
  { q: "Do you work with businesses?", a: "Yes. We clear offices, rentals, and storage units as well as homes." },
];

export default function WhatWeTake() {
  return (
    <>
      <Intro title="What we take" lede="We haul almost anything from a home, yard, or business that isn't hazardous. If it's not listed here, text us a photo and we'll tell you.">
        <Buttons />
      </Intro>
      <section className="wrap">
        <h2>Main services</h2>
        <ServiceList />
      </section>
      <section className="wrap halves top-aligned">
        <div className="prose">
          <h2>We also haul</h2>
          <p>These are priced by how much of the trailer they fill, starting at {price.minimum}.</p>
          <h3 id="grills">Grills and outdoor kitchens</h3>
          <p>Gas, charcoal, electric, and pellet grills, smokers, fire pits, and built-in units. Tell us if there's a propane tank so we can plan for it.</p>
          <h3 id="playsets">Playsets and trampolines</h3>
          <p>Swing sets, wooden and metal playsets, trampolines, slides, playhouses, and basketball hoops. We take them apart on site. If posts are set in concrete, mention it when you ask for a quote.</p>
          <h3 id="exercise">Exercise equipment</h3>
          <p>Treadmills, ellipticals, bikes, rowing machines, weight benches, free weights, and home gyms.</p>
          <h3 id="scrap">Scrap metal</h3>
          <p>Steel, iron, aluminum, copper pipe, metal shelving, fencing, siding, and old tools.</p>
        </div>
        <div>
          <div className="cant" id="cant-take">
            <h2>What we can't take</h2>
            <ul>
              <li>Batteries, including lithium and lead-acid</li>
              <li>Fluorescent light bulbs</li>
              <li>Liquid hazardous waste of any kind, including paint</li>
              <li>Most other hazardous waste</li>
            </ul>
            <p>Not sure about something? Text a photo to <a href={`sms:${business.phoneLink}`}>{business.phone}</a>.</p>
          </div>
          <Faqs faqs={faqs} />
        </div>
      </section>
      <Cta />
    </>
  );
}
