import type { Faq } from "../types";

export function Faqs({ faqs }: { faqs: Faq[] }) {
  return (
    <section>
      <h2>Common questions</h2>
      <div className="faqs">
        {faqs.map(({ q, a }) => (
          <details key={q}><summary>{q}</summary><p>{a}</p></details>
        ))}
      </div>
    </section>
  );
}
