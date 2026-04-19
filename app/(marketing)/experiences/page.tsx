import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Section from "@/components/shared/Section";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SchemaService from "@/components/shared/SchemaService";
import Card from "@/components/ui/Card";
import { LOCATION } from "@/lib/config";
import ExperienceEnquiryForm from "./ExperienceEnquiryForm";

export const metadata: Metadata = {
  title:
    "Beach Treasure Hunts Sydney | Freshwater Beach | Kids, Family & Corporate",
  description:
    "Real metal detectors, buried treasure, actual digging. Kids birthday parties, family treasure hunts, and corporate team events on Freshwater Beach, Sydney.",
};

const experiences = [
  {
    title: "Kids birthday treasure hunt",
    description:
      "Six to eight real metal detectors, buried coins and trinkets, a treasure map, and a briefing that makes them feel like proper explorers. Ages 6+.",
    price: "From $500",
    href: "/experiences/kids-birthday-treasure-hunt",
    image: "/images/experiences/birthday-beach.jpg",
    imageAlt: "Kids detecting on Freshwater Beach at a birthday party",
  },
  {
    title: "Family treasure hunt",
    description:
      "A Sunday that beats another brunch. Grab a couple of detectors, head to the beach, and see who finds the most. We set up the treasure, you take the credit.",
    price: "From $300",
    href: "/experiences/family-treasure-hunt",
    image: "/images/hero/kids-beach-treasure.jpg",
    imageAlt: "Family treasure hunting on the beach",
  },
  {
    title: "Corporate team event",
    description:
      "An offsite people don't moan about. Crews, maps, a leaderboard, and actual competition. Works for 10 to 60 people on Freshwater Beach.",
    price: "From $800",
    href: "/experiences/corporate",
    image: "/images/experiences/corporate-outdoor.jpg",
    imageAlt: "Corporate team doing a metal detecting event outdoors",
  },
];

export default function ExperiencesLandingPage() {
  return (
    <>
      <SchemaService
        name="Beach Treasure Hunt Experiences"
        description="Kids birthday parties, family treasure hunts, and corporate team events with real metal detectors on Freshwater Beach, Sydney."
        url="/experiences"
        priceFrom={300}
      />

      {/* Hero */}
      <Section bg="bg-sand-50">
        <Breadcrumbs items={[{ label: "Experiences" }]} />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-earth-900 mb-4">
              Beach treasure hunts on Freshwater Beach, Sydney
            </h1>
            <p className="text-lg text-earth-700 leading-relaxed">
              Not a simulated experience. Not a screen. Real Minelab detectors on
              a real beach, finding actual things we&apos;ve buried in the sand. Kids love
              it. Adults love it more than they expect to.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src="/images/hero/kids-beach-treasure.jpg"
              alt="Kids using real metal detectors on Freshwater Beach"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </Section>

      {/* Experience cards */}
      <Section>
        <h2 className="font-display text-3xl font-bold text-earth-900 mb-10 text-center">
          Pick your adventure
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {experiences.map((exp) => (
            <Link key={exp.href} href={exp.href} className="group">
              <Card className="h-full p-0 overflow-hidden transition-shadow group-hover:shadow-md group-hover:border-bush-600">
                <div className="relative aspect-[3/2]">
                  <Image
                    src={exp.image}
                    alt={exp.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-earth-900 mb-2 group-hover:text-bush-600 transition-colors">
                    {exp.title}
                  </h3>
                  <p className="text-earth-700 mb-3">{exp.description}</p>
                  <p className="text-lg font-semibold text-bush-600">
                    {exp.price}
                  </p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </Section>

      {/* Why Freshwater */}
      <Section bg="bg-sand-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-6">
            Why {LOCATION.beach}?
          </h2>
          <div className="grid gap-6 sm:grid-cols-3 text-left">
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900 mb-2">
                Proper sand
              </h3>
              <p className="text-earth-700">
                Wide, flat beach with good clean sand. Perfect for burying
                treasure and detecting it. Not too rocky, not too silty.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900 mb-2">
                Sheltered spot
              </h3>
              <p className="text-earth-700">
                The south end of {LOCATION.beach} is protected from the worst
                of the wind. Good for groups who don&apos;t want to eat sand
                with their sausage rolls.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900 mb-2">
                Easy access
              </h3>
              <p className="text-earth-700">
                Parking, toilets, a kiosk for coffees, and we&apos;re right
                there at {LOCATION.name}. Near{" "}
                {LOCATION.nearestSuburbs.slice(0, 2).join(" and ")}.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Enquiry form */}
      <Section id="enquire">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-2 text-center">
            Book your treasure hunt
          </h2>
          <p className="text-earth-700 text-center mb-8">
            Tell us the date, group size, and what you&apos;re after. We&apos;ll
            get back to you within 24 hours.
          </p>
          <ExperienceEnquiryForm />
        </div>
      </Section>
    </>
  );
}
