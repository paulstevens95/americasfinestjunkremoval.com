import { business } from "../data/business";

export function Cta() {
  return (
    <section className="wrap">
      <div className="cta">
        <div>
          <h2>Want a price first?</h2>
          <p>Text a photo to <a href={`sms:${business.phoneLink}`}>{business.phone}</a> and we'll reply with one. You can also call, {business.hours.text}.</p>
        </div>
        <a className="btn primary" href="/bookonline.html">Book a pickup</a>
      </div>
    </section>
  );
}
