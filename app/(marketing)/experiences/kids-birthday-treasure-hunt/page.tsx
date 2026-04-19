import type { Metadata } from "next";
import Image from "next/image";
import Section from "@/components/shared/Section";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SchemaService from "@/components/shared/SchemaService";
import Card from "@/components/ui/Card";
import { LOCATION } from "@/lib/config";
import ExperienceEnquiryForm from "../ExperienceEnquiryForm";

export const metadata: Metadata = {
  title:
    "Kids Birthday Treasure Hunt | Freshwater Beach | Metal Detector Hire Sydney",
  description:
    "A kids' birthday party they'll actually remember. Real metal detectors, buried treasure, and actual digging on Freshwater Beach. From $500 for up to 12 kids.",
};

const whatsIncluded = [
  "6-8 real metal detectors (not toys)",
  "Buried coins, trinkets, and a few special finds",
  "A treasure map for each kid",
  "A proper briefing — how to hold the detector, how to read the signals",
  "A host who runs the whole thing so you can relax",
  "About 90 minutes on the beach",
];

export default function KidsBirthdayPage() {
  return (
    <>
      <SchemaService
        name="Kids Birthday Treasure Hunt"
        description="Metal detector birthday party for kids on Freshwater Beach, Sydney. Real detectors, buried treasure, and a host. Ages 6+, up to 12 kids."
        url="/experiences/kids-birthday-treasure-hunt"
        priceFrom={500}
      />

      {/* Hero */}
      <Section bg="bg-sand-50">
        <Breadcrumbs
          items={[
            { label: "Experiences", href: "/experiences" },
            { label: "Kids birthday treasure hunt" },
          ]}
        />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-earth-900 mb-4">
              A kids&apos; party they&apos;ll actually remember.
            </h1>
            <p className="text-lg text-earth-700 leading-relaxed">
              Not a bouncy castle. Not a screen. Real metal detectors on a real
              beach, digging up actual treasure. They&apos;ll talk about this
              one for years.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src="/images/experiences/birthday-beach.jpg"
              alt="Kids using metal detectors at a birthday party on Freshwater Beach"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </Section>

      {/* What you get */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-2">
            What you get for $500
          </h2>
          <p className="text-earth-700 mb-6">Up to 12 kids. Ages 6 and up.</p>
          <ul className="space-y-3">
            {whatsIncluded.map((item, i) => (
              <li key={i} className="flex gap-3 items-start text-earth-700">
                <span className="text-bush-600 font-bold">+</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* How it runs */}
      <Section bg="bg-sand-50">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-6">
            How it works
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900">
                Before you arrive
              </h3>
              <p className="text-earth-700 mt-1">
                We bury the treasure in a roped-off section of{" "}
                {LOCATION.beach}. Coins, trinkets, and a few special finds
                go in at different depths. We draw up a treasure map for each
                kid.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900">
                The briefing (10 mins)
              </h3>
              <p className="text-earth-700 mt-1">
                Our host shows the kids how to hold the detector, what the
                beeps mean, and how to dig without flinging sand at each other.
                They love this bit — it makes them feel like real detectorists.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900">
                The hunt (60-75 mins)
              </h3>
              <p className="text-earth-700 mt-1">
                Kids pair up and take turns sweeping. Every beep is exciting.
                Every dig is a surprise. Some find junk (also exciting).
                The host keeps things moving and makes sure everyone gets finds.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900">
                The wrap-up
              </h3>
              <p className="text-earth-700 mt-1">
                Everyone counts their treasure, we announce the biggest find,
                and the birthday kid gets a bonus prize. Then you&apos;re free
                — cake on the beach, swim, whatever you like.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Pricing & details */}
      <Section>
        <div className="grid gap-8 md:grid-cols-2 max-w-4xl">
          <Card bg="bg-white">
            <h3 className="font-display text-xl font-bold text-earth-900 mb-4">
              Pricing
            </h3>
            <ul className="space-y-3 text-earth-700">
              <li className="flex justify-between border-b border-sand-100 pb-2">
                <span>Up to 12 kids</span>
                <span className="font-semibold text-earth-900">$500</span>
              </li>
              <li className="flex justify-between border-b border-sand-100 pb-2">
                <span>13-20 kids</span>
                <span className="font-semibold text-earth-900">$700</span>
              </li>
              <li className="flex justify-between">
                <span>Extra detectors (each)</span>
                <span className="font-semibold text-earth-900">$50</span>
              </li>
            </ul>
          </Card>

          <Card bg="bg-white">
            <h3 className="font-display text-xl font-bold text-earth-900 mb-4">
              Details
            </h3>
            <ul className="space-y-2 text-earth-700">
              <li>
                <strong className="text-earth-900">Ages:</strong> 6 and up.
                Under-6s can join in but need a parent helping.
              </li>
              <li>
                <strong className="text-earth-900">Where:</strong>{" "}
                {LOCATION.beach}, south end near {LOCATION.name}.
              </li>
              <li>
                <strong className="text-earth-900">When:</strong> Weekends and
                school holidays. Weekdays by arrangement.
              </li>
              <li>
                <strong className="text-earth-900">Weather:</strong> We&apos;ll
                reschedule for free if it&apos;s genuinely awful.
              </li>
            </ul>
          </Card>
        </div>
      </Section>

      {/* Enquiry form */}
      <Section bg="bg-sand-50" id="enquire">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-2 text-center">
            Book a kids&apos; treasure hunt
          </h2>
          <p className="text-earth-700 text-center mb-8">
            Tell us the date, the number of kids, and their ages. We&apos;ll
            sort the rest.
          </p>
          <ExperienceEnquiryForm defaultExperience="kids-birthday" />
        </div>
      </Section>
    </>
  );
}
