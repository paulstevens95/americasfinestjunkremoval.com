import { business } from "../data/business";
import { mainNav, services, type NavItem } from "../data/nav";
import { Icon } from "./Icon";

const desktopNav: NavItem[] = [
  { title: "Pricing", path: "/pricing.html" },
  { title: "What we take", path: "/whatwetake.html" },
  { title: "About", path: "/about.html" },
];

function MenuList({ label, items, path }: { label: string; items: NavItem[]; path: string }) {
  return (
    <div>
      <p className="label">{label}</p>
      <ul>
        {items.map((item) => (
          <li key={item.path}>
            <a href={item.path} aria-current={item.path === path ? "page" : undefined}>{item.title}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Header({ path }: { path: string }) {
  return (
    <>
      <header className="top">
        <div className="wrap">
          <a href="/" className="logo">
            <img src="/images/logo.webp" alt={business.name} width={480} height={109} />
          </a>
          <nav className="desk" aria-label="Main">
            {desktopNav.map((item) => (
              <a key={item.path} href={item.path} aria-current={item.path === path ? "page" : undefined}>{item.title}</a>
            ))}
            <button type="button" popoverTarget="menu">All pages</button>
            <a href={`tel:${business.phoneLink}`} className="tel">{business.phone}</a>
            <a href="/bookonline.html" className="btn primary">Book online</a>
          </nav>
        </div>
      </header>
      <nav id="menu" popover="auto" aria-label="All pages">
        <div className="cols">
          <MenuList label="Start here" items={mainNav} path={path} />
          <MenuList label="Services" items={services} path={path} />
        </div>
      </nav>
      <nav className="bar" aria-label="Quick actions">
        <a href={`tel:${business.phoneLink}`}><Icon name="phone" />Call</a>
        <a href={`sms:${business.phoneLink}`}><Icon name="text" />Text</a>
        <a href="/bookonline.html" className="book"><Icon name="book" />Book</a>
        <button type="button" popoverTarget="menu"><Icon name="menu" />Menu</button>
      </nav>
    </>
  );
}
