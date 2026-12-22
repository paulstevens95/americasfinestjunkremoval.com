import { Buttons } from "../components/Buttons";
import { Intro } from "../components/Intro";
import { business } from "../data/business";
import type { PageMeta } from "../types";

export const meta: PageMeta = {
  path: "/bookonline.html",
  title: "Book Junk Removal in San Diego | America's Finest",
  description: `Pick a time for junk removal in San Diego or El Cajon. Choose mattress, single item, or multiple items, or text ${business.phone} for a quote first.`,
};

const calendar = `${business.bookingUrl}?embed_domain=americasfinestjunkremoval.com&embed_type=Inline&hide_landing_page_details=1&hide_gdpr_banner=1&primary_color=c8281e`;

export default function BookOnline() {
  return (
    <>
      <Intro title="Book a pickup" lede={`Choose a time below. If you want a price first, call or text a photo to ${business.phone} and we'll quote it for free.`}>
        <Buttons showBook={false} />
      </Intro>
      <section className="wrap booking">
        <ul className="plain">
          <li><strong>Mattress disposal</strong><br />Choose your mattress size.</li>
          <li><strong>Single item removal</strong><br />One or two items at a flat price.</li>
          <li><strong>Multiple item removal</strong><br />A 2-hour arrival window. We contact you when we're on our way.</li>
        </ul>
        <div>
          <iframe src={calendar} title="Booking calendar" />
          <p className="note">Calendar slow or not loading? <a href={business.bookingUrl}>Open it on Calendly</a></p>
        </div>
      </section>
    </>
  );
}
