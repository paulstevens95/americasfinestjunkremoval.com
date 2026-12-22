import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/archivo/wght.css";
import "./styles/site.css";
import { App } from "./App";
import { findPage } from "./routes";
import { trackContacts } from "./tracking";

trackContacts();

const root = document.getElementById("root")!;
const page = findPage(window.location.pathname);
const app = <StrictMode><App page={page} /></StrictMode>;

if (import.meta.env.DEV) {
  document.title = page.meta.title;
  createRoot(root).render(app);
} else {
  hydrateRoot(root, app);
}
