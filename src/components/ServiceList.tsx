import { services } from "../data/nav";
import { Icon } from "./Icon";

export function ServiceList() {
  return (
    <ul className="services">
      {services.map((s) => (
        <li key={s.path}>
          <a href={s.path}><span className="name">{s.title}</span><span className="cost">{s.price}</span><Icon name="arrow" size={18} /></a>
        </li>
      ))}
    </ul>
  );
}
