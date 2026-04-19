import { BUSINESS } from "@/lib/config";

type SchemaProductProps = {
  name: string;
  description: string;
  slug: string;
  priceFrom: number;
  image?: string;
};

export default function SchemaProduct({
  name,
  description,
  slug,
  priceFrom,
  image,
}: SchemaProductProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${name} Hire`,
    description,
    brand: {
      "@type": "Brand",
      name: "Minelab",
    },
    ...(image && { image: `${BUSINESS.url}${image}` }),
    url: `${BUSINESS.url}/rent/${slug}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "AUD",
      price: priceFrom,
      priceValidUntil: new Date(
        new Date().getFullYear() + 1,
        0,
        1
      ).toISOString().split("T")[0],
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "LocalBusiness",
        name: BUSINESS.name,
      },
    },
  };

  // Safe: JSON-LD schema uses only hardcoded product data, no user input
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
