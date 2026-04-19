import { BUSINESS, LOCATION } from "@/lib/config";

type SchemaServiceProps = {
  name: string;
  description: string;
  url: string;
  priceFrom?: number;
};

export default function SchemaService({
  name,
  description,
  url,
  priceFrom,
}: SchemaServiceProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${BUSINESS.url}${url}`,
    provider: {
      "@type": "LocalBusiness",
      name: BUSINESS.name,
      areaServed: "Sydney, NSW, Australia",
      address: {
        "@type": "PostalAddress",
        addressLocality: LOCATION.shortName,
        addressRegion: "NSW",
        addressCountry: "AU",
      },
    },
    ...(priceFrom && {
      offers: {
        "@type": "Offer",
        priceCurrency: "AUD",
        price: priceFrom,
        availability: "https://schema.org/InStock",
      },
    }),
  };

  // Safe: JSON-LD schema uses only hardcoded service data, no user input
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
