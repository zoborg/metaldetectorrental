import Image from "next/image";
import Button from "@/components/ui/Button";
import { BUSINESS, LOCATION } from "@/lib/config";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center">
      <Image
        src="/images/hero/freshwater-beach.jpg"
        alt={`${LOCATION.beach} at dawn — where you'll test your detector`}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-3xl leading-tight">
          Rent a metal detector in Sydney. Test it on the sand before you leave.
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-sand-100 max-w-2xl leading-relaxed">
          Minelab detectors from $50/day. Based at{" "}
          {LOCATION.name} on the Northern Beaches — 20 paces from the beach. Free demo on
          the sand with every rental.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/rent" size="lg">
            See detectors &amp; prices
          </Button>
          <Button href="/lost" variant="secondary" size="lg" className="border-white text-white hover:bg-white hover:text-earth-900">
            Lost something?
          </Button>
        </div>
        <p className="mt-4 text-sand-200 text-sm">
          Or text{" "}
          <a
            href={`tel:${BUSINESS.phoneInternational}`}
            className="text-white underline underline-offset-2"
          >
            {BUSINESS.phone}
          </a>
          {" "}&mdash; we reply fast.
        </p>
      </div>
    </section>
  );
}
