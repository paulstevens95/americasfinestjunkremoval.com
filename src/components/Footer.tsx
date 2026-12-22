import { Fragment } from "react";
import { business } from "../data/business";
import { mainNav, services, type NavItem } from "../data/nav";

const Links = ({ items }: { items: NavItem[] }) => (
  <ul>{items.map((item) => <li key={item.path}><a href={item.path}>{item.title}</a></li>)}</ul>
);

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <p><strong>{business.name}</strong></p>
          <p>Family-owned in {business.city}, {business.state}<br /><a href={`tel:${business.phoneLink}`}>{business.phone}</a><br />{business.hours.text}</p>
          <p>Reviews on {business.reviews.map(({ site, url }, i) => <Fragment key={site}>{i > 0 && " and "}<a href={url}>{site}</a></Fragment>)}</p>
        </div>
        <Links items={mainNav} />
        <Links items={services} />
      </div>
    </footer>
  );
}
