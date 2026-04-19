import type { Metadata } from "next";
import Section from "@/components/shared/Section";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SchemaService from "@/components/shared/SchemaService";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { CheckCircle, XCircle } from "lucide-react";
import { BUSINESS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Lost Something in the Garden? | Metal Detector Hire Sydney",
  description:
    "Lost a ring, keys, or buried item in the garden? Here's when a metal detector works well in gardens and when it doesn't. Honest advice, Freshwater Beach pickup.",
};

const worksWell = [
  "Item is metal (rings, keys, coins, tools)",
  "You know the rough area — within a few square metres",
  "The ground is soil, grass, or mulch (not concrete or pavers)",
  "The item was lost recently (not decades ago under a rebuilt garden)",
  "The area isn't full of buried rubbish, old wire, or construction waste",
];

const doesntWork = [
  "The item isn't metal (plastic, wood, stone)",
  "The garden's been renovated and the soil is full of nails and wire",
  "You have no idea where in a large property it might be",
  "The item is under concrete, thick paving, or a deck",
  "It's a very small item (tiny earring stud) in deep, rocky soil",
];

export default function GardenPage() {
  return (
    <>
      <SchemaService
        name="Garden Metal Detector Hire"
        description="Rent a metal detector to find lost items in gardens. Gold Monster 1000 and Equinox 900 available from Freshwater Beach, Sydney."
        url="/lost/garden"
      />

      <Section bg="bg-sand-50">
        <Breadcrumbs
          items={[
            { label: "Lost something?", href: "/lost" },
            { label: "Garden" },
          ]}
        />
        <div className="mb-8 rounded-lg bg-surf-600 p-4 text-center text-white">
          <p className="font-semibold">Need help now? Call or text{" "}
            <a href={`tel:${BUSINESS.phoneInternational}`} className="underline">{BUSINESS.phone}</a>
          </p>
        </div>
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-earth-900 mb-4">
            Gardens are workable.
          </h1>
          <p className="text-lg text-earth-700 leading-relaxed">
            Soil, grass, mulch — detectors handle all of these well. The trick
            is knowing whether there&apos;s too much other metal in the ground
            to get a clean signal. Here&apos;s how to work it out.
          </p>
        </div>
      </Section>

      {/* When it works / doesn't */}
      <Section>
        <div className="grid gap-8 md:grid-cols-2 max-w-4xl">
          <div>
            <h2 className="font-display text-2xl font-bold text-earth-900 mb-6">
              When this works well
            </h2>
            <ul className="space-y-3">
              {worksWell.map((item, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <CheckCircle className="w-5 h-5 text-bush-600 flex-shrink-0 mt-0.5" />
                  <span className="text-earth-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-earth-900 mb-6">
              When it doesn&apos;t
            </h2>
            <ul className="space-y-3">
              {doesntWork.map((item, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <XCircle className="w-5 h-5 text-alert-600 flex-shrink-0 mt-0.5" />
                  <span className="text-earth-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Detector recommendations */}
      <Section bg="bg-sand-50">
        <h2 className="font-display text-3xl font-bold text-earth-900 mb-2">
          Which detector for a garden?
        </h2>
        <p className="text-earth-700 mb-8 max-w-2xl">
          Gardens are tricky because there&apos;s often other metal around —
          old nails, wire, bits of fencing. The right detector helps you cut
          through the noise.
        </p>
        <div className="grid gap-6 md:grid-cols-2 max-w-4xl">
          <Card className="border-gold-500 border-2">
            <div className="text-sm font-semibold text-gold-600 uppercase tracking-wide mb-2">
              Small items &amp; jewellery
            </div>
            <h3 className="font-display text-xl font-bold text-earth-900 mb-2">
              Minelab Gold Monster 1000
            </h3>
            <p className="text-earth-700 mb-4">
              Insanely sensitive to small gold and fine jewellery. If you&apos;re
              looking for a ring, earring, or small pendant in the garden, this
              is the one. It picks up things other detectors miss — but it also
              picks up more junk, so patience helps.
            </p>
            <Button href="/rent/gold-monster-1000" size="sm">
              Check availability
            </Button>
          </Card>

          <Card className="border-bush-600 border-2">
            <div className="text-sm font-semibold text-bush-600 uppercase tracking-wide mb-2">
              Damp gardens &amp; larger items
            </div>
            <h3 className="font-display text-xl font-bold text-earth-900 mb-2">
              Minelab Equinox 900
            </h3>
            <p className="text-earth-700 mb-4">
              Better discrimination — it can tell you whether a signal is
              likely a coin or a nail. If the garden&apos;s damp or
              you&apos;re looking for something bigger (keys, a tool, buried
              tin), this handles the ground conditions better.
            </p>
            <Button href="/rent/equinox-900" size="sm">
              Check availability
            </Button>
          </Card>
        </div>
      </Section>

      {/* Tips */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl font-bold text-earth-900 mb-4">
            Garden detecting tips
          </h2>
          <ul className="space-y-3 text-earth-700">
            <li>
              <strong className="text-earth-900">Clear the surface first.</strong>{" "}
              Move pots, garden tools, and anything metal out of the search area.
              They&apos;ll give false signals.
            </li>
            <li>
              <strong className="text-earth-900">Go slow.</strong> Gardens have
              more targets per square metre than beaches. Swing the coil slowly
              and overlap your passes.
            </li>
            <li>
              <strong className="text-earth-900">Use a small digging tool.</strong>{" "}
              A hand trowel works better than a spade. You want to remove small
              scoops of soil so you don&apos;t fling the item further away.
            </li>
            <li>
              <strong className="text-earth-900">Check your hole.</strong> After
              you dig a target, scan the hole again. Sometimes the item falls to
              the bottom of the plug.
            </li>
          </ul>

          <div className="mt-8">
            <Button href="/rent" size="lg">
              Pick a detector &rarr;
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
