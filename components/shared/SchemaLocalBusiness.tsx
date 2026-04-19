import { LOCATION, BUSINESS } from "@/lib/config";

export default function SchemaLocalBusiness() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS.name,
    description: `Minelab metal detector rentals, lost item recovery, beach treasure hunts, and buying advice in Sydney. Based at ${LOCATION.fullDescription}.`,
    telephone: BUSINESS.phoneInternational,
    email: BUSINESS.email,
    url: BUSINESS.url,
    areaServed: {
      "@type": "City",
      name: "Sydney",
      containedInPlace: {
        "@type": "State",
        name: "New South Wales",
        containedInPlace: {
          "@type": "Country",
          name: "Australia",
        },
      },
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Freshwater",
      addressRegion: "NSW",
      postalCode: "2096",
      addressCountry: "AU",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      description: "By appointment",
    },
    image: `${BUSINESS.url}/images/logo.svg`,
    logo: `${BUSINESS.url}/images/logo.svg`,
    geo: {
      "@type": "GeoCoordinates",
      latitude: -33.7817,
      longitude: 151.2863,
    },
    // sameAs: placeholder for Google Business Profile and social links once set up
    sameAs: [],
    priceRange: "$$",
  };

  // Safe: JSON-LD schema uses only hardcoded business data, no user input
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
