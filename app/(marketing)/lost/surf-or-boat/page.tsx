import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/shared/Section";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SchemaService from "@/components/shared/SchemaService";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { BUSINESS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Lost Something in the Water? | Metal Detector Hire Sydney",
  description:
    "Lost a ring or jewellery in the surf or from a boat? Time matters. Here's what to do right now and which underwater detector to rent.",
};

const steps = [
  {
    title: "Mark the spot from land",
    detail:
      "Line up two landmarks — a lifeguard tower and a Norfolk pine, a bin and a rock. Triangulate. Water all looks the same once you're back on shore.",
  },
  {
    title: "Note the tide",
    detail:
      "Check the tide chart. If it's going out, the area you need to search might be exposed soon. If it's coming in, the item's getting buried deeper.",
  },
  {
    title: "Don't rake the bottom",
    detail:
      "Same as on land — shuffling your feet or digging around pushes things deeper into the sand. Leave it alone.",
  },
  {
    title: "Snorkel first if you can",
    detail:
      "If the water's clear and shallow (under a metre), a quick snorkel can sometimes spot a glinting ring before you even need a detector.",
  },
  {
    title: "Rent the Equinox 900",
    detail:
      "It's waterproof, handles saltwater mineralisation, and it's the only detector we rent that works properly in the surf zone. The Go-Find won't cut it here.",
  },
];

export default function SurfOrBoatPage() {
  return (
    <>
      <SchemaService
        name="Underwater Metal Detector Hire"
        description="Rent a waterproof metal detector for surf and water recovery. Minelab Equinox 900 available from Freshwater Beach, Sydney."
        url="/lost/surf-or-boat"
      />

      <Section bg="bg-sand-50">
        <Breadcrumbs
          items={[
            { label: "Lost something?", href: "/lost" },
            { label: "Surf or boat" },
          ]}
        />
        <div className="mb-8 rounded-lg bg-surf-600 p-4 text-center text-white">
          <p className="font-semibold">Need help now? Call or text{" "}
            <a href={`tel:${BUSINESS.phoneInternational}`} className="underline">{BUSINESS.phone}</a>
          </p>
        </div>
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-earth-900 mb-4">
            Lost it in the water?
          </h1>
          <p className="text-lg text-earth-700 leading-relaxed">
            This one&apos;s harder than dry land, but it&apos;s far from
            hopeless. The key is speed — currents move things, tides bury them,
            and every hour makes the search area bigger.
          </p>
        </div>
      </Section>

      {/* Urgent banner */}
      <Section bg="bg-surf-600" className="py-6 md:py-8">
        <div className="text-white text-center">
          <p className="text-xl md:text-2xl font-display font-bold mb-2">
            Time matters. Currents move things. Tides bury them.
          </p>
          <p className="text-white/90">
            Text or call us now:{" "}
            <a
              href={`tel:${BUSINESS.phoneInternational}`}
              className="font-bold underline underline-offset-4 hover:text-gold-500 transition-colors"
            >
              {BUSINESS.phone}
            </a>
          </p>
        </div>
      </Section>

      {/* Steps */}
      <Section>
        <h2 className="font-display text-3xl font-bold text-earth-900 mb-8">
          What to do right now
        </h2>
        <ol className="space-y-6 max-w-3xl">
          {steps.map((step, i) => (
            <li key={i} className="flex gap-4">
              <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-surf-600 text-white font-bold text-lg">
                {i + 1}
              </span>
              <div>
                <h3 className="font-display text-lg font-bold text-earth-900">
                  {step.title}
                </h3>
                <p className="text-earth-700 mt-1">{step.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Detector + pricing */}
      <Section bg="bg-sand-50">
        <div className="grid gap-8 md:grid-cols-2 items-start max-w-4xl">
          <div>
            <h2 className="font-display text-3xl font-bold text-earth-900 mb-4">
              You need the Equinox 900
            </h2>
            <p className="text-earth-700 mb-4 leading-relaxed">
              It&apos;s the only detector we rent that&apos;s waterproof enough
              for surf-zone work. Multi-frequency technology means it handles
              the mineralised saltwater sand that drives cheaper detectors
              crazy.
            </p>
            <p className="text-earth-700 mb-6 leading-relaxed">
              You can submerge the coil and shaft. Don&apos;t submerge the
              control pod beyond about a metre — it&apos;s water-resistant, not
              a dive unit.
            </p>
            <Button href="/rent/equinox-900" size="lg">
              Check Equinox 900 availability
            </Button>
          </div>

          <Card bg="bg-white">
            <h3 className="font-display text-lg font-bold text-earth-900 mb-4">
              Quick pricing
            </h3>
            <ul className="space-y-3 text-earth-700">
              <li className="flex justify-between border-b border-sand-100 pb-2">
                <span>24 hours</span>
                <span className="font-semibold text-earth-900">$100</span>
              </li>
              <li className="flex justify-between border-b border-sand-100 pb-2">
                <span>Long weekend (Thu–Tue)</span>
                <span className="font-semibold text-earth-900">$150</span>
              </li>
              <li className="flex justify-between border-b border-sand-100 pb-2">
                <span>Full week</span>
                <span className="font-semibold text-earth-900">$250</span>
              </li>
              <li className="flex justify-between">
                <span>Bond (refundable)</span>
                <span className="font-semibold text-earth-900">$250</span>
              </li>
            </ul>
          </Card>
        </div>
      </Section>

      {/* Honesty section */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-earth-900 mb-4">
            The honest bit
          </h2>
          <p className="text-earth-700 mb-4 leading-relaxed">
            Water recovery is harder than dry land. If you lost something in
            deep water (over chest height), strong current, or heavy surf,
            a handheld detector probably won&apos;t get it done. You might
            need a professional diver with specialist gear.
          </p>
          <p className="text-earth-700 leading-relaxed">
            Shallow water — knee-deep, calm conditions, sandy bottom? That&apos;s
            very doable. Plenty of people find rings in the shallows every
            weekend. The Equinox 900 is built for exactly this.
          </p>
          <p className="mt-6 text-sm text-earth-600">
            Read our guide:{" "}
            <Link href="/guides/how-to-find-a-lost-ring-on-the-beach" className="text-bush-600 underline hover:text-bush-700">
              How to find a lost ring on the beach
            </Link>
          </p>
        </div>
      </Section>
    </>
  );
}
