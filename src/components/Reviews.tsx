import { business } from "../data/business";
import { Icon } from "./Icon";

export function Reviews() {
  return (
    <section className="wrap" id="reviews">
      <h2>What customers say</h2>
      <p>Reviewers often mention quick quotes, fair prices, and Paul showing up on time.</p>
      <ul className="reviews">
        {business.reviews.map(({ site, url, rating, count }) => (
          <li key={site}>
            <a href={url}>
              <strong>{rating}</strong>
              <span><b>{site}</b><br />{count} reviews</span>
              <Icon name="arrow" size={18} />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
