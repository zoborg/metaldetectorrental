import Image from "next/image";
import Section from "@/components/shared/Section";
import PricingTable from "@/components/rental/PricingTable";
import RequestToBookForm from "@/components/rental/RequestToBookForm";
import SchemaProduct from "@/components/shared/SchemaProduct";
import type { Detector } from "@/lib/detectors";

type DetectorPageProps = {
  detector: Detector;
  children?: React.ReactNode;
};

export default function DetectorPage({ detector, children }: DetectorPageProps) {
  return (
    <>
      <SchemaProduct
        name={detector.name}
        description={detector.description}
        slug={detector.slug}
        priceFrom={detector.priceFrom}
        image={detector.image}
      />

      {/* Hero */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h1 className="font-display text-4xl font-bold text-earth-900 md:text-5xl">
              {detector.name}
            </h1>
            <p className="mt-4 text-xl text-earth-700">{detector.tagline}</p>
            <p className="mt-2 inline-block rounded-full bg-gold-500/20 px-4 py-1 text-sm font-semibold text-gold-600">
              From ${detector.priceFrom}/day
            </p>
            <p className="mt-6 text-earth-700 leading-relaxed">
              {detector.description}
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-sand-100">
            <Image
              src={detector.image}
              alt={detector.name}
              fill
              className="object-contain p-8"
              priority
            />
          </div>
        </div>
      </Section>

      {/* Good for / Not for */}
      <Section bg="bg-sand-50">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-earth-900">
              What it&apos;s good for
            </h2>
            <ul className="mt-4 space-y-3">
              {detector.goodFor.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 text-bush-600">&#10003;</span>
                  <span className="text-earth-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {detector.notFor.length > 0 && (
            <div>
              <h2 className="font-display text-2xl font-bold text-earth-900">
                Not the right one for
              </h2>
              <ul className="mt-4 space-y-3">
                {detector.notFor.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 text-alert-600">&#10007;</span>
                    <span className="text-earth-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      {/* Extra sections injected by individual pages */}
      {children}

      {/* Pricing */}
      <Section id="pricing">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            Pricing
          </h2>
          <div className="mt-8">
            <PricingTable
              pricing={detector.pricing}
              deposit={detector.deposit}
            />
          </div>
        </div>
      </Section>

      {/* Booking form */}
      <Section bg="bg-sand-50" id="book">
        <div className="mx-auto max-w-2xl">
          <RequestToBookForm detectorSlug={detector.slug} detectorName={detector.name} />
        </div>
      </Section>
    </>
  );
}
