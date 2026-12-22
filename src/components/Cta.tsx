import { business } from "../data/business";
import { Buttons } from "./Buttons";

export function Cta() {
  return (
    <section className="wrap">
      <div className="cta">
        <div>
          <h2>Get a free quote</h2>
          <p>Text a photo of what you need gone to {business.phone}, or pick a time online. We take {business.payment}.</p>
        </div>
        <Buttons />
      </div>
    </section>
  );
}
