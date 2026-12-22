import { useEffect, useState } from "react";
import { Intro } from "../components/Intro";
import { business } from "../data/business";
import type { PageMeta } from "../types";

export const meta: PageMeta = {
  path: "/bookonline.html",
  title: "Book Junk Removal in San Diego | America's Finest",
  description: `Pick a time for junk removal in San Diego or El Cajon. Choose a mattress, one or two items, or a trailer load. You can also call or text ${business.phone}.`,
};

const events = ["mattress", "flat-rate", "general-junk-pickup"];
const options = "?embed_domain=americasfinestjunkremoval.com&embed_type=Inline&hide_landing_page_details=1&hide_gdpr_banner=1&primary_color=c8281e";

export default function BookOnline() {
  const [event, setEvent] = useState("");
  useEffect(() => {
    const requested = window.location.hash.slice(1);
    if (events.includes(requested)) setEvent(`/${requested}`);
  }, []);
  return (
    <>
      <Intro
        title="Book a pickup"
        lede={<>Choose what you have, then pick a time at least 24 hours from now. If you'd rather talk to us, call <a href={`tel:${business.phoneLink}`}>{business.phone}</a> or <a href={`sms:${business.phoneLink}`}>send a text</a>.</>}
      />
      <div className="wrap booking">
        <iframe key={event} src={business.bookingUrl + event + options} title="Booking calendar" />
        <p className="note">Calendar not loading? <a href={business.bookingUrl}>Open it on Calendly</a></p>
        <h2>After you book</h2>
        <ul>
          <li>Text a photo of what's going to <a href={`sms:${business.phoneLink}`}>{business.phone}</a> so we can confirm your price before we come.</li>
          <li>The time you pick is an arrival window: 1 hour for a mattress or one or two items, 2 hours for a trailer load. We'll contact you when we're on our way.</li>
          <li>You approve the final price before we load anything.</li>
          <li>To change your time, use the link in your confirmation email.</li>
        </ul>
      </div>
    </>
  );
}
