import Image from "next/image";
import Link from "next/link";
import Section from "@/components/shared/Section";
import Card from "@/components/ui/Card";
import { detectors } from "@/lib/detectors";

export default function DetectorCards() {
  return (
    <Section bg="bg-sand-50">
      <div className="text-center">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-earth-900">
          Three detectors. One of them is right for you.
        </h2>
        <p className="mt-4 text-lg text-earth-700">
          All Minelab. All recent models. All ready to go.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {detectors.map((detector) => (
          <Card key={detector.slug} className="flex flex-col overflow-hidden p-0">
            <div className="relative h-48 bg-sand-100">
              <Image
                src={detector.image}
                alt={detector.name}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-contain p-4"
              />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <h3 className="font-display text-xl font-semibold text-earth-900">
                {detector.name}
              </h3>
              <p className="mt-2 text-earth-700 leading-relaxed flex-1">
                {detector.description}
              </p>
              <p className="mt-4 text-lg font-semibold text-bush-600">
                From ${detector.priceFrom} / day
              </p>
              <Link
                href={`/rent/${detector.slug}`}
                className="mt-3 inline-flex items-center text-bush-600 font-semibold hover:text-bush-700 transition-colors"
              >
                See details &rarr;
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}
