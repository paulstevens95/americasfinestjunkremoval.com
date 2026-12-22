import { StrictMode } from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import { App } from "./App";
import { Head } from "./components/Head";
import { business } from "./data/business";
import { redirects } from "./data/redirects";
import { notFound, pages } from "./routes";

export { redirects };
export const siteUrl = business.url;

export const rendered = [...pages, notFound].map((page) => ({
  path: page.meta.path,
  indexed: !page.meta.noindex,
  head: renderToStaticMarkup(<Head meta={page.meta} />),
  body: renderToString(<StrictMode><App page={page} /></StrictMode>),
}));
