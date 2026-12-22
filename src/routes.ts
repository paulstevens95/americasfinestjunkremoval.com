import type { Page } from "./types";
import * as About from "./pages/About";
import * as BookOnline from "./pages/BookOnline";
import * as Home from "./pages/Home";
import * as NotFound from "./pages/NotFound";
import * as Pricing from "./pages/Pricing";
import * as WhatWeTake from "./pages/WhatWeTake";
import * as Appliances from "./pages/services/Appliances";
import * as Construction from "./pages/services/Construction";
import * as Ewaste from "./pages/services/Ewaste";
import * as Furniture from "./pages/services/Furniture";
import * as HotTub from "./pages/services/HotTub";
import * as Junk from "./pages/services/Junk";
import * as Mattress from "./pages/services/Mattress";
import * as Yard from "./pages/services/Yard";

const toPage = (m: { meta: Page["meta"]; default: Page["Component"] }): Page => ({ meta: m.meta, Component: m.default });

export const notFound = toPage(NotFound);

export const pages: Page[] = [
  Home, Pricing, WhatWeTake, BookOnline, About,
  Furniture, Mattress, Appliances, Ewaste, HotTub, Construction, Yard, Junk,
].map(toPage);

export function findPage(pathname: string): Page {
  const path = pathname === "/index.html" ? "/" : pathname;
  return pages.find(({ meta }) => meta.path === path || meta.path === `${path}.html`) ?? notFound;
}
