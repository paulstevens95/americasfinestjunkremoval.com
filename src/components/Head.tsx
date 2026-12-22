import { analyticsId, business } from "../data/business";
import { price } from "../data/prices";
import type { PageMeta } from "../types";

const businessId = `${business.url}/#business`;

function schemaFor({ path, service }: PageMeta) {
  const graph: object[] = [
    {
      "@type": "LocalBusiness",
      "@id": businessId,
      name: business.name,
      url: `${business.url}/`,
      telephone: business.phoneLink,
      image: `${business.url}/images/share.jpg`,
      logo: `${business.url}/images/icon-512.png`,
      description: `Family-owned junk removal and hauling in ${business.city}, serving San Diego County within ${business.radiusMiles} miles.`,
      priceRange: `${price.minimum}-${price.full}`,
      paymentAccepted: business.payment,
      address: { "@type": "PostalAddress", addressLocality: business.city, addressRegion: business.state, addressCountry: "US" },
      openingHoursSpecification: { "@type": "OpeningHoursSpecification", dayOfWeek: business.hours.days, opens: business.hours.opens, closes: business.hours.closes },
      hasMap: business.mapUrl,
      sameAs: business.reviews.map((r) => r.url),
      areaServed: {
        "@type": "GeoCircle",
        geoMidpoint: { "@type": "GeoCoordinates", latitude: business.latitude, longitude: business.longitude },
        geoRadius: business.radiusMiles * 1609,
      },
    },
  ];
  if (service) {
    graph.push(
      { "@type": "Service", name: service.name, serviceType: service.type, description: service.description, url: business.url + path, provider: { "@id": businessId } },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${business.url}/` },
          { "@type": "ListItem", position: 2, name: "What we take", item: `${business.url}/what-we-take` },
          { "@type": "ListItem", position: 3, name: service.type },
        ],
      },
    );
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c");
}

// Forwarding pages save the original referrer so Analytics still credits the right source.
// The visit_home_page conversion in Analytics only matches /index.html, which old in-site Home links used.
const analyticsScript = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
window["ga-disable-${analyticsId}"]=location.hostname==="localhost";
let from;try{from=sessionStorage.getItem("referrer");sessionStorage.removeItem("referrer")}catch{}
gtag("js",new Date());gtag("config","${analyticsId}",from?{page_referrer:from}:{});
if(location.pathname==="/"&&document.referrer.startsWith(location.origin+"/"))gtag("event","visit_home_page");`;

export function Head({ meta }: { meta: PageMeta }) {
  const url = business.url + meta.path;
  return (
    <>
      <title>{meta.title}</title>
      <meta name="description" content={meta.description} />
      {meta.noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={business.name} />
      <meta property="og:title" content={meta.title} />
      <meta property="og:description" content={meta.description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={`${business.url}/images/share.jpg`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemaFor(meta) }} />
      <script async src={`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`} />
      <script dangerouslySetInnerHTML={{ __html: analyticsScript }} />
    </>
  );
}
