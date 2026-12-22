import { Intro } from "../components/Intro";
import { ServiceList } from "../components/ServiceList";
import type { PageMeta } from "../types";

export const meta: PageMeta = {
  path: "/404.html",
  title: "Page not found",
  description: "This page doesn't exist.",
  noindex: true,
};

export default function NotFound() {
  return (
    <>
      <Intro title="We couldn't find that page" lede={<>It may have moved. Try the <a href="/">home page</a>, <a href="/pricing.html">pricing</a>, or one of our services.</>} />
      <section className="wrap"><ServiceList /></section>
    </>
  );
}
