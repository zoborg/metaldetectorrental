import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Section from "@/components/shared/Section";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SchemaService from "@/components/shared/SchemaService";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { LOCATION, BUSINESS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Lost Something? Detector Hire Sydney",
  description:
    "Lost a ring, keys, or phone? Rent a metal detector from Freshwater Surf Club, Sydney and search for it yourself. We'll tell you which detector to grab.",
};

const scenarios = [
  {
    title: "Beach or park",
    description:
      "Ring off a finger, keys in the grass, phone in the sand. Dry ground is metal-detecting at its easiest.",
    href: "/lost/beach-or-park",
    emoji: "🏖️",
  },
  {
    title: "Surf or boat",
    description:
      "Rings off fingers in the water, bracelets off wrists. Time matters here — currents and tides shift things fast.",
    href: "/lost/surf-or-boat",
    emoji: "🌊",
  },
  {
    title: "Garden",
    description:
      "Something buried, dropped in long grass, or hidden by a relative who forgot where they put it.",
    href: "/lost/garden",
    emoji: "🌿",
  },
  {
    title: "Inside a house",
    description:
      "The honest answer: detectors usually don't work well indoors. But we'll explain why and what to try instead.",
    href: "/lost/inside-a-house",
    emoji: "🏠",
  },
];

export default function LostLandingPage() {
  return (
    <>
      <SchemaService
        name="Metal Detector Hire for Lost Item Searches"
        description="Rent a metal detector to search for lost rings, keys, phones, and jewellery yourself. Based at Freshwater Surf Club, Sydney's Northern Beaches."
        url="/lost"
      />

      {/* Hero */}
      <Section bg="bg-sand-50">
        <Breadcrumbs items={[{ label: "Lost something?" }]} />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-earth-900 mb-4">
              Lost something? Rent a detector and find&nbsp;it.
            </h1>
            <p className="text-lg text-earth-700 leading-relaxed">
              Tell us where you lost it, and we&apos;ll tell you which detector
              to grab and whether a search is likely to work. We rent you the
              right gear, show you how to use it, and you go find it yourself.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src="/images/lost/ring-on-sand.jpg"
              alt="A ring sitting on sand at Freshwater Beach"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </Section>

      {/* Urgent call-out */}
      <Section bg="bg-surf-600" className="py-8 md:py-10">
        <div className="text-white text-center">
          <p className="text-xl md:text-2xl font-display font-bold mb-2">
            Lost it today? Near the Northern Beaches?
          </p>
          <p className="text-white/90 mb-4">
            We&apos;re at {LOCATION.name}, right on{" "}
            {LOCATION.beach}. If you&apos;re near{" "}
            {LOCATION.nearestSuburbs.join(", ")}, you could have a detector in
            your hands today.
          </p>
          <a
            href={`tel:${BUSINESS.phoneInternational}`}
            className="inline-flex items-center gap-2 text-xl font-bold text-white underline underline-offset-4 hover:text-gold-500 transition-colors"
          >
            Call {BUSINESS.phone}
          </a>
        </div>
      </Section>

      {/* Scenario cards */}
      <Section>
        <h2 className="font-display text-3xl font-bold text-earth-900 mb-2 text-center">
          Where did you lose it?
        </h2>
        <p className="text-earth-700 text-center mb-10 max-w-2xl mx-auto">
          Different spots need different approaches. Pick the one that fits and
          we&apos;ll walk you through it.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          {scenarios.map((scenario) => (
            <Link key={scenario.href} href={scenario.href} className="group">
              <Card className="h-full transition-shadow group-hover:shadow-md group-hover:border-bush-600">
                <div className="text-3xl mb-3">{scenario.emoji}</div>
                <h3 className="font-display text-xl font-bold text-earth-900 mb-2 group-hover:text-bush-600 transition-colors">
                  {scenario.title}
                </h3>
                <p className="text-earth-700">{scenario.description}</p>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      {/* Success stories */}
      <Section bg="bg-sand-100">
        <h2 className="font-display text-2xl font-bold text-earth-900 mb-6 text-center">
          People who rented a detector and found what they lost.
        </h2>
        <div className="grid gap-6 md:grid-cols-2 max-w-3xl mx-auto">
          <Card bg="bg-white">
            <p className="text-gold-500 font-display font-semibold mb-2">The engagement ring</p>
            <p className="text-earth-700 text-sm leading-relaxed">
              A couple&apos;s ring slipped off while applying sunscreen, bounced
              off a rock, and landed in the sand. After two hours searching with
              a Go-Find 66, her fiance found it. They&apos;d almost given up.
            </p>
          </Card>
          <Card bg="bg-white">
            <p className="text-gold-500 font-display font-semibold mb-2">The grandmother&apos;s bracelet</p>
            <p className="text-earth-700 text-sm leading-relaxed">
              A family heirloom bracelet lost off the back of a boat. They
              rented the Equinox 900, went underwater, and found it. That
              bracelet had been in the family for generations.
            </p>
          </Card>
        </div>
      </Section>

      {/* Honest note */}
      <Section bg="bg-sand-50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-2xl font-bold text-earth-900 mb-4">
            We won&apos;t pretend everything&apos;s findable.
          </h2>
          <p className="text-earth-700 leading-relaxed mb-6">
            Some things are genuinely hard to find — deep water, heavy surf,
            inside a house full of nails. We&apos;d rather tell you that upfront
            than rent you a detector that won&apos;t help. Click through to
            your scenario and we&apos;ll give you the real picture.
          </p>
          <Button href={`tel:${BUSINESS.phoneInternational}`} variant="primary">
            Call us — we&apos;ll tell you straight
          </Button>
        </div>
      </Section>
    </>
  );
}
