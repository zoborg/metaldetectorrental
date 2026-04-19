import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import Section from "@/components/shared/Section";
import Card from "@/components/ui/Card";
import { LOCATION, BUSINESS } from "@/lib/config";

export const metadata: Metadata = {
  title: `Visit Us | Metal Detector Hire at ${LOCATION.name}, Sydney`,
  description: `Pick up and drop off your metal detector rental at ${LOCATION.fullDescription}. Parking info, directions, and what to expect.`,
};

export default function VisitPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-earth-900 text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/hero/surf-club-architecture.jpg"
            alt={LOCATION.name}
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <Breadcrumbs items={[{ label: "Visit us" }]} />
          <h1 className="font-display text-4xl font-bold sm:text-5xl lg:text-6xl">
            Find us at {LOCATION.name}.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80 leading-relaxed">
            Right on {LOCATION.beach}, {LOCATION.region}. Twenty paces from
            the sand.
          </p>
        </div>
      </section>

      {/* The location */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            The location
          </h2>
          <div className="mt-6 space-y-4 text-earth-700 leading-relaxed">
            <p>
              {LOCATION.name} sits right on the beachfront at {LOCATION.beach}.
              It&apos;s one of the oldest surf clubs in the world — and it
              happens to be about twenty steps from the sand. That&apos;s not
              an accident. We picked this spot so every rental pickup can
              include a quick demo on the beach if you want one.
            </p>
          </div>
        </div>
      </Section>

      {/* Getting here */}
      <Section bg="bg-sand-50">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            Getting here
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <Card>
              <h3 className="font-display text-lg font-bold text-earth-900">
                Driving
              </h3>
              <p className="mt-3 text-sm text-earth-700 leading-relaxed">
                Freshwater is about 20 minutes from the city via Warringah Road
                or Military Road. There&apos;s free street parking along the
                beachfront on Lumsdaine Drive and the surrounding streets.
                Weekend mornings fill up fast in summer, so come early or try
                the side streets up the hill.
              </p>
            </Card>

            <Card>
              <h3 className="font-display text-lg font-bold text-earth-900">
                Bus
              </h3>
              <p className="mt-3 text-sm text-earth-700 leading-relaxed">
                The 139 bus from the city stops on Lawrence Street, a short
                walk from the beach. From Manly, the 140 or 142 will get you
                to Freshwater in about 10 minutes. Check the Transport NSW app
                for live times.
              </p>
            </Card>

            <Card>
              <h3 className="font-display text-lg font-bold text-earth-900">
                Walking from Manly
              </h3>
              <p className="mt-3 text-sm text-earth-700 leading-relaxed">
                It&apos;s a cracking coastal walk from Manly Wharf along the
                headland to Freshwater — about 25 minutes. You&apos;ll pass
                Queenscliff on the way. Bring a coffee.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      {/* Why we meet here */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            Why we meet here
          </h2>
          <div className="mt-6 space-y-4 text-earth-700 leading-relaxed">
            <p>
              We&apos;re twenty paces from the sand. When you pick up your
              detector, we can walk straight down to the beach and show you how
              it works — on actual sand, with actual targets, in actual
              conditions. Not in a car park. Not on carpet.
            </p>
            <p>
              Every rental includes a quick beach demo if you want one. Most
              people do. It makes a big difference, especially if you&apos;re
              new to detecting.
            </p>
          </div>
        </div>
      </Section>

      {/* Address note */}
      <Section bg="bg-sand-50">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            A note about the address
          </h2>
          <div className="mt-6 space-y-4 text-earth-700 leading-relaxed">
            <p>
              We share the exact pickup location when you book. We&apos;re at
              {" "}{LOCATION.name} on {LOCATION.beach}, but the specific meeting
              spot is confirmed in your booking email. This keeps things
              simple for everyone.
            </p>
            <p>
              If you need to get in touch before your pickup, call{" "}
              <a
                href={`tel:${BUSINESS.phoneInternational}`}
                className="text-bush-600 hover:text-bush-700 underline"
              >
                {BUSINESS.phone}
              </a>
              {" "}or email{" "}
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-bush-600 hover:text-bush-700 underline"
              >
                {BUSINESS.email}
              </a>
              .
            </p>
          </div>
        </div>
      </Section>

      {/* Nearby */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            While you&apos;re here
          </h2>
          <p className="mt-4 text-earth-700 leading-relaxed">
            Freshwater&apos;s a good spot to spend a morning.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <Card>
              <h3 className="font-display text-lg font-bold text-earth-900">
                Pilu at Freshwater
              </h3>
              <p className="mt-3 text-sm text-earth-700 leading-relaxed">
                Sardinian Italian restaurant right on the beach. Excellent
                lunch spot. Book ahead.
              </p>
            </Card>

            <Card>
              <h3 className="font-display text-lg font-bold text-earth-900">
                Freshwater to Manly headland walk
              </h3>
              <p className="mt-3 text-sm text-earth-700 leading-relaxed">
                One of Sydney&apos;s best short coastal walks. Takes about 25
                minutes, passes through Queenscliff, and finishes at Manly
                Wharf where you can catch a ferry back to the city.
              </p>
            </Card>

            <Card>
              <h3 className="font-display text-lg font-bold text-earth-900">
                Manly
              </h3>
              <p className="mt-3 text-sm text-earth-700 leading-relaxed">
                Ten minutes up the road. The Corso, the ferry wharf, Shelly
                Beach — you know the drill. Good place to test your rental
                detector on a busy beach.
              </p>
            </Card>

            <Card>
              <h3 className="font-display text-lg font-bold text-earth-900">
                Curl Curl Lagoon
              </h3>
              <p className="mt-3 text-sm text-earth-700 leading-relaxed">
                Five minutes south. The lagoon area and the grassy banks are
                popular picnic spots — and surprisingly good detecting ground.
                Old coins turn up here regularly.
              </p>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
