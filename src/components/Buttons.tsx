import { business } from "../data/business";

export function Buttons({ bookUrl = "/bookonline.html", showBook = true }: { bookUrl?: string; showBook?: boolean }) {
  return (
    <div className="btns">
      {showBook && <a className="btn primary" href={bookUrl}>Book online</a>}
      <a className="btn" href={`tel:${business.phoneLink}`}>Call {business.phone}</a>
      <a className="btn" href={`sms:${business.phoneLink}`}>Text a photo</a>
    </div>
  );
}
