import type { ReactNode } from "react";
import { services } from "../data/nav";
import { business } from "../data/business";
import { price, type PriceTableData } from "../data/prices";
import type { Faq, PageMeta } from "../types";
import { Cta } from "./Cta";
import { Faqs } from "./Faqs";
import { Intro } from "./Intro";
import { Loads } from "./Loads";
import { PriceTable } from "./PriceTable";

interface Props {
  meta: PageMeta;
  tables?: PriceTableData[];
  priceNote?: string;
  bookUrl?: string;
  photo?: { file: string; alt: string };
  faqs: Faq[];
  related: string[];
  children: ReactNode;
}

const defaultNote = `Prices are per item, with a ${price.minimum} minimum per pickup.`;

export function ServiceLayout({ meta, tables, priceNote = defaultNote, bookUrl = "/bookonline.html", photo, faqs, related, children }: Props) {
  const service = meta.service!;
  return (
    <>
      <Intro title={service.name} lede={service.description} crumb={service.type} />
      <div className="wrap split">
        <aside aria-label="Prices">
          {tables ? tables.map((t) => <PriceTable key={t.title} table={t} />) : <><h2>Price by load</h2><Loads /></>}
          <p className="note">{priceNote} <a href="/pricing.html">See all pricing</a></p>
          <a className="btn primary wide" href={bookUrl}>Book a pickup</a>
          <p className="note center">Or call or text <a href={`tel:${business.phoneLink}`}>{business.phone}</a></p>
        </aside>
        <div className="prose">
          {photo && <img className="photo" src={`/images/photos/${photo.file}`} alt={photo.alt} width={800} height={600} loading="lazy" />}
          {children}
          <Faqs faqs={faqs} />
          <h2>Related services</h2>
          <ul className="plain">
            {services.filter((s) => related.includes(s.path)).map((s) => <li key={s.path}><a href={s.path}>{s.title}</a></li>)}
          </ul>
        </div>
      </div>
      <Cta />
    </>
  );
}
