import type { Metadata } from "next";
import Section from "@/components/shared/Section";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { CheckCircle } from "lucide-react";
import { BUSINESS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Lost Something Inside a House? | Metal Detector Hire Sydney",
  description:
    "Honest answer: metal detectors usually don't work indoors. Houses are full of metal. Here's what to try instead — and the rare cases where a detector might help.",
};

const tryInstead = [
  {
    title: "Systematic hand search",
    detail:
      "Start where you last remember having the item. Work outward in a grid. Move every single object. People underestimate how well this works.",
  },
  {
    title: "Retrace your patterns",
    detail:
      "Where did you walk? What did you pick up? When did you last definitely have it? Most lost items are within two metres of where you last used them.",
  },
  {
    title: "Check soft furnishings",
    detail:
      "Couch cushions, under seat cushions, behind pillows, inside duvet covers, in pockets of clothes on chairs. Rings and earrings love to hide in fabric.",
  },
  {
    title: "Check containers",
    detail:
      "Bins, bags, boxes, drawers you opened that day. People absent-mindedly drop things into whatever their hand is near. Check the kitchen bin before it goes out.",
  },
  {
    title: "Look up and down",
    detail:
      "On top of cupboards, behind furniture, underneath appliances. Use a torch at ground level — it casts long shadows that reveal small objects on the floor.",
  },
];

const mightHelp = [
  "Attic with a wooden floor and no wiring — minimal interference",
  "Crawl space under the house — dirt floor, few metal objects",
  "Shed or garage with a concrete slab — if it's not full of tools and metal junk",
  "Wooden deck — less metal than inside a house",
];

export default function InsideAHousePage() {
  return (
    <>
      <Section bg="bg-sand-50">
        <Breadcrumbs
          items={[
            { label: "Lost something?", href: "/lost" },
            { label: "Inside a house" },
          ]}
        />
        <div className="mb-8 rounded-lg bg-surf-600 p-4 text-center text-white">
          <p className="font-semibold">Need help now? Call or text{" "}
            <a href={`tel:${BUSINESS.phoneInternational}`} className="underline">{BUSINESS.phone}</a>
          </p>
        </div>
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-earth-900 mb-4">
            Can you use a metal detector inside a house? Usually, no.
          </h1>
          <p className="text-lg text-earth-700 leading-relaxed">
            We know that&apos;s not what you want to hear. But we&apos;d rather
            be straight with you than take your money for a detector that
            won&apos;t work indoors.
          </p>
        </div>
      </Section>

      {/* Why it doesn't work */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-4">
            Why detectors struggle indoors
          </h2>
          <p className="text-earth-700 mb-4 leading-relaxed">
            Your house is made of metal. Nails in the framing. Wiring in the
            walls. Plumbing under the floor. Screws in the floorboards.
            Reinforcement in the concrete slab. Metal brackets, metal hinges,
            metal everything.
          </p>
          <p className="text-earth-700 mb-4 leading-relaxed">
            A metal detector can&apos;t tell the difference between your lost
            ring and a nail in the floor joist. Every square centimetre of your
            house will beep. You&apos;ll get a constant signal everywhere,
            which means you&apos;ll get useful information nowhere.
          </p>
          <p className="text-earth-700 leading-relaxed">
            This isn&apos;t a limitation of cheap detectors — even a $10,000
            professional unit has the same problem. The physics don&apos;t
            change just because the machine costs more.
          </p>
        </div>
      </Section>

      {/* What to try instead */}
      <Section bg="bg-sand-50">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-8">
            What to try instead
          </h2>
          <p className="text-earth-700 mb-6">
            These are genuinely more effective than a metal detector for indoor
            searches. We&apos;re not just trying to be helpful — this is
            actually the best advice we can give.
          </p>
          <ol className="space-y-6">
            {tryInstead.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full bg-earth-900 text-white font-bold text-lg">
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
        </div>
      </Section>

      {/* When it might work */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-4">
            When a detector might still help indoors
          </h2>
          <p className="text-earth-700 mb-6 leading-relaxed">
            There are a few spots in or around a house where a detector can
            actually be useful. The common thread: less metal in the
            surroundings.
          </p>
          <ul className="space-y-3">
            {mightHelp.map((item, i) => (
              <li key={i} className="flex gap-3 items-start">
                <CheckCircle className="w-5 h-5 text-bush-600 flex-shrink-0 mt-0.5" />
                <span className="text-earth-700">{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-earth-700 mt-6 leading-relaxed">
            If your item might be in the garden rather than inside the house,
            that&apos;s a much better scenario.{" "}
            <a
              href="/lost/garden"
              className="text-bush-600 underline underline-offset-2 hover:text-bush-700 transition-colors"
            >
              Check our garden page
            </a>{" "}
            — gardens are very detectable.
          </p>
        </div>
      </Section>

      {/* Reluctant CTA */}
      <Section bg="bg-sand-50">
        <div className="max-w-3xl">
          <Card bg="bg-white">
            <h2 className="font-display text-2xl font-bold text-earth-900 mb-4">
              Still want to give it a crack?
            </h2>
            <p className="text-earth-700 mb-4 leading-relaxed">
              Look, we&apos;ve told you the odds. But if you&apos;re searching
              an attic, crawl space, or shed — or you just want to rule it
              out — the Gold Monster 1000 is your best bet. It&apos;s the
              most sensitive to small gold and fine jewellery.
            </p>
            <p className="text-earth-700 mb-6 leading-relaxed">
              Just know that inside a normal room with plasterboard walls and
              a timber floor, you&apos;re going to get signals everywhere. We
              won&apos;t be offended if you bring it back and say it
              didn&apos;t work — we did warn you.
            </p>
            <Button href="/rent/gold-monster-1000">
              I&apos;ll give it a go &rarr;
            </Button>
          </Card>
        </div>
      </Section>
    </>
  );
}
