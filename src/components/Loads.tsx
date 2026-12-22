import { loads } from "../data/prices";

function TrailerGauge({ fill }: { fill: number }) {
  const height = 30 * fill;
  return (
    <svg className="gauge" viewBox="0 0 96 58" aria-hidden="true">
      <rect x="6" y={39 - height} width="78" height={height} className="fill" />
      <path d="M5 8v32h80V8M85 38h9M25 8v32M45 8v32M65 8v32" className="frame" />
      <circle cx="38" cy="47" r="7" className="wheel" />
      <circle cx="56" cy="47" r="7" className="wheel" />
    </svg>
  );
}

export function Loads() {
  return (
    <ul className="loads">
      {loads.map((load) => (
        <li key={load.name}>
          <TrailerGauge fill={load.fill} />
          <span className="name">{load.name}</span>
          <strong>{load.price}</strong>
          <span className="yards">{load.yards} cubic yards</span>
        </li>
      ))}
    </ul>
  );
}
