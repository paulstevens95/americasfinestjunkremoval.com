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
          <p>Family-owned in {business.city}, {business.state}<br /><a href={`tel:${business.phoneLink}`}>{business.phone}</a><br />{business.hours.text}<br /><a href={business.google.profileUrl}>Reviews on Google</a></p>
        </div>
        <Links items={mainNav} />
        <Links items={services} />
      </div>
    </footer>
  );
}
