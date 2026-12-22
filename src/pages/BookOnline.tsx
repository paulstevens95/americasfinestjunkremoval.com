import { Intro } from "../components/Intro";
import { business } from "../data/business";
import type { PageMeta } from "../types";

export const meta: PageMeta = {
  path: "/bookonline.html",
  title: "Book Junk Removal in San Diego | America's Finest",
  description: `Pick a time for junk removal in San Diego or El Cajon. Choose mattress, single item, or multiple items, or call or text ${business.phone} instead.`,
};

const calendar = `${business.bookingUrl}?embed_domain=americasfinestjunkremoval.com&embed_type=Inline&hide_landing_page_details=1&hide_gdpr_banner=1&primary_color=c8281e`;

export default function BookOnline() {
  return (
    <>
      <Intro
        title="Book a pickup"
        lede={<>Choose what you have, then pick a time. If you'd rather talk to us, call <a href={`tel:${business.phoneLink}`}>{business.phone}</a> or <a href={`sms:${business.phoneLink}`}>send a text</a>.</>}
      />
      <div className="wrap booking">
        <iframe src={calendar} title="Booking calendar" />
        <p className="note">For multiple items, we arrive within a 2-hour window and contact you when we're on our way.</p>
        <p className="note">Calendar not loading? <a href={business.bookingUrl}>Open it on Calendly</a></p>
      </div>
    </>
  );
}
