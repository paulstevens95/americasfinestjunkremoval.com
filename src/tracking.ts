declare global {
  interface Window {
    gtag?: (command: "event", name: string) => void;
  }
}

const track = (name: string) => window.gtag?.("event", name);

export function trackContacts() {
  document.addEventListener("click", (e) => {
    const href = (e.target as Element).closest("a")?.getAttribute("href");
    if (href?.startsWith("tel:")) track("click_to_call");
    if (href?.startsWith("sms:")) track("click_to_text");
  });
  window.addEventListener("message", (e) => {
    if (e.origin === "https://calendly.com" && e.data?.event === "calendly.event_scheduled") track("book_pickup");
  });
}
