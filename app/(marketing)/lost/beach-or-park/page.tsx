import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/shared/Section";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SchemaService from "@/components/shared/SchemaService";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { BUSINESS, LOCATION } from "@/lib/config";

export const metadata: Metadata = {
  title: "Lost Something at the Beach or Park? | Metal Detector Hire Sydney",
  description:
    "Lost a ring, keys, or phone on the beach or in a park? Here's exactly what to do and which detector to rent. Honest advice from Freshwater Beach.",
};

const steps = [
  {
    title: "Mark the spot",
    detail:
      "Drop a pin on your phone, stick a stick in the ground, pile up some rocks. Anything. You'll forget exactly where you were standing — everyone does.",
  },
  {
    title: "Don't rake or dig",
    detail:
      "Resist the urge to start scooping sand with your hands. You'll push the item deeper or sideways. Leave the ground alone.",
  },
  {
    title: "Stay nearby if you can",
    detail:
      "If you're still at the beach, stay. It's way easier to detect when you know the area is roughly \"right here\" rather than \"somewhere along this 200-metre stretch.\"",
  },
  {
    title: "Check the tide and wind",
    detail:
      "If the tide's coming in, you've got less time. If it's going out, relax — the area's about to get bigger and easier to search.",
  },
  {
    title: "Call us",
    detail: `Ring ${BUSINESS.phone}. We'll ask a few questions, tell you which detector to grab, and get you set up fast. We're at ${LOCATION.beach} so if you're nearby, it's quick.`,
  },
];

export default function BeachOrParkPage() {
  return (
    <>
      <SchemaService
        name="Beach & Park Metal Detector Hire"
        description="Rent a metal detector to find lost items at beaches and parks across Sydney. Pickup from Freshwater Beach."
        url="/lost/beach-or-park"
      />

      <Section bg="bg-sand-50">
        <Breadcrumbs
          items={[
            { label: "Lost something?", href: "/lost" },
            { label: "Beach or park" },
          ]}
        />
        <div className="mb-8 rounded-lg bg-surf-600 p-4 text-center text-white">
          <p className="font-semibold">Need help now? Call or text{" "}
            <a href={`tel:${BUSINESS.phoneInternational}`} className="underline">{BUSINESS.phone}</a>
          </p>
        </div>
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-earth-900 mb-4">
            You&apos;ll probably find it.
          </h1>
          <p className="text-lg text-earth-700 leading-relaxed">
            Beaches and parks are where metal detectors do their best work. Dry
            sand, short grass, open ground — this is what they&apos;re built for.
            If you know roughly where you lost it, your odds are genuinely good.
          </p>
        </div>
      </Section>

      {/* Steps */}
      <Section>
        <h2 className="font-display text-3xl font-bold text-earth-900 mb-8">
          What to do before you rent
        </h2>
        <ol className="space-y-6 max-w-3xl">
          {steps.map((step, i) => (
            <li key={i} className="flex gap-4">
              <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-bush-600 text-white font-bold text-lg">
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

      {/* Detector recommendations */}
      <Section bg="bg-sand-50">
        <h2 className="font-display text-3xl font-bold text-earth-900 mb-2">
          Which detector?
        </h2>
        <p className="text-earth-700 mb-8 max-w-2xl">
          It depends on where exactly. Dry sand and grass are different to wet
          sand near the water&apos;s edge.
        </p>
        <div className="grid gap-6 md:grid-cols-2 max-w-4xl">
          <Card className="border-bush-600 border-2">
            <div className="text-sm font-semibold text-bush-600 uppercase tracking-wide mb-2">
              Dry sand &amp; grass
            </div>
            <h3 className="font-display text-xl font-bold text-earth-900 mb-2">
              Minelab Go-Find 66
            </h3>
            <p className="text-earth-700 mb-4">
              Dead simple to use. Turn it on, swing it, listen for beeps.
              Perfect for parks, dry beach sand, and anywhere you&apos;re not
              near the waterline. You&apos;ll be detecting within two minutes of
              opening the case.
            </p>
            <Button href="/rent/go-find-66" size="sm">
              Check availability
            </Button>
          </Card>

          <Card className="border-gold-500 border-2">
            <div className="text-sm font-semibold text-gold-600 uppercase tracking-wide mb-2">
              Wet sand &amp; waterline
            </div>
            <h3 className="font-display text-xl font-bold text-earth-900 mb-2">
              Minelab Equinox 900
            </h3>
            <p className="text-earth-700 mb-4">
              More powerful, handles mineralised wet sand without false signals.
              If your item went in near the water&apos;s edge or the sand is
              damp, this is the one. Waterproof to the coil, too.
            </p>
            <Button href="/rent/equinox-900" size="sm">
              Check availability
            </Button>
          </Card>
        </div>
      </Section>

      {/* Realistic expectations */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-4">
            What you&apos;ll find (realistic version)
          </h2>
          <p className="text-earth-700 mb-4 leading-relaxed">
            Here&apos;s the truth: you&apos;ll find a lot of junk before you
            find your thing. Bottle caps, foil, old coins, random bits of metal.
            That&apos;s normal. Every beep isn&apos;t your ring.
          </p>
          <p className="text-earth-700 mb-4 leading-relaxed">
            The good news? Each piece of junk you dig narrows the search area.
            And on a beach or park, the signal for a ring or a set of keys is
            usually clear and consistent. You&apos;ll get a feel for what&apos;s
            junk and what&apos;s real pretty quickly.
          </p>
          <p className="text-earth-700 mb-6 leading-relaxed">
            Most people who know roughly where they lost something on dry sand
            find it within 30 minutes. Wet sand takes longer — maybe an hour.
            If you&apos;re in a big park with no idea where you dropped it,
            budget a couple of hours.
          </p>
          <Button href="/rent" size="lg">
            Pick a detector &rarr;
          </Button>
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
