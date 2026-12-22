import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import type { Page } from "./types";

export function App({ page: { meta, Component } }: { page: Page }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header path={meta.path} />
      <main id="main">
        <Component />
      </main>
      <Footer />
    </>
  );
}
