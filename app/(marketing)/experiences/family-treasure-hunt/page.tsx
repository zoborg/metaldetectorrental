import type { Metadata } from "next";
import Section from "@/components/shared/Section";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SchemaService from "@/components/shared/SchemaService";
import Card from "@/components/ui/Card";
import { LOCATION } from "@/lib/config";
import ExperienceEnquiryForm from "../ExperienceEnquiryForm";

export const metadata: Metadata = {
  title:
    "Family Treasure Hunt | Freshwater Beach | Metal Detector Hire Sydney",
  description:
    "A Sunday that beats another lunch. Real metal detectors, buried treasure on Freshwater Beach. Fun for all ages. From $300.",
};

export default function FamilyTreasureHuntPage() {
  return (
    <>
      <SchemaService
        name="Family Treasure Hunt Experience"
        description="Family treasure hunt with real metal detectors on Freshwater Beach, Sydney. All ages welcome. From $300."
        url="/experiences/family-treasure-hunt"
        priceFrom={300}
      />

      <Section bg="bg-sand-50">
        <Breadcrumbs
          items={[
            { label: "Experiences", href: "/experiences" },
            { label: "Family treasure hunt" },
          ]}
        />
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-earth-900 mb-4">
            A Sunday that beats another lunch.
          </h1>
          <p className="text-lg text-earth-700 leading-relaxed">
            Grab the family, head to {LOCATION.beach}, and spend a couple of
            hours finding actual treasure in the sand. No screens. No
            reservations. Just sun, sand, and the thrill of hearing a beep
            and not knowing what&apos;s under there.
          </p>
        </div>
      </Section>

      {/* What's different */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-6">
            How it&apos;s different from the kids&apos; party
          </h2>
          <div className="space-y-4 text-earth-700">
            <p>
              The kids&apos; birthday version is a hosted event — we run the
              whole thing. The family treasure hunt is more relaxed. We set up
              the treasure, give you a quick briefing, hand over the detectors,
              and let you go at your own pace.
            </p>
            <p>
              It works for any mix of ages. Grandparents, teenagers, toddlers
              on a parent&apos;s hip — everyone can join in. The adults
              usually get more competitive than the kids, which is half the fun.
            </p>
            <p>
              You don&apos;t need a reason. It doesn&apos;t have to be a
              birthday or a holiday. Sometimes a random Saturday at the beach
              with something to actually do is all you need.
            </p>
          </div>
        </div>
      </Section>

      {/* What you get */}
      <Section bg="bg-sand-50">
        <div className="grid gap-8 md:grid-cols-2 max-w-4xl">
          <Card bg="bg-white">
            <h3 className="font-display text-xl font-bold text-earth-900 mb-4">
              What&apos;s included
            </h3>
            <ul className="space-y-2 text-earth-700">
              <li className="flex gap-2">
                <span className="text-bush-600 font-bold">+</span>
                3-4 metal detectors (enough for a family to rotate)
              </li>
              <li className="flex gap-2">
                <span className="text-bush-600 font-bold">+</span>
                Buried treasure — coins, trinkets, a few surprises
              </li>
              <li className="flex gap-2">
                <span className="text-bush-600 font-bold">+</span>
                A treasure map and a quick briefing
              </li>
              <li className="flex gap-2">
                <span className="text-bush-600 font-bold">+</span>
                About 2 hours of detecting time
              </li>
              <li className="flex gap-2">
                <span className="text-bush-600 font-bold">+</span>
                Keep what you find
              </li>
            </ul>
          </Card>

          <Card bg="bg-white">
            <h3 className="font-display text-xl font-bold text-earth-900 mb-4">
              Pricing
            </h3>
            <ul className="space-y-3 text-earth-700">
              <li className="flex justify-between border-b border-sand-100 pb-2">
                <span>Family (up to 6 people)</span>
                <span className="font-semibold text-earth-900">$300</span>
              </li>
              <li className="flex justify-between border-b border-sand-100 pb-2">
                <span>Extended family (7-12)</span>
                <span className="font-semibold text-earth-900">$450</span>
              </li>
              <li className="flex justify-between">
                <span>Extra detectors (each)</span>
                <span className="font-semibold text-earth-900">$50</span>
              </li>
            </ul>
          </Card>
        </div>
      </Section>

      {/* Logistics */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-6">
            The practical bits
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900 mb-1">
                Where
              </h3>
              <p className="text-earth-700">
                {LOCATION.beach}, south end. We&apos;ll tell you exactly where
                to meet when you book.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900 mb-1">
                When
              </h3>
              <p className="text-earth-700">
                Any day, but weekends and school holidays are most popular.
                Morning sessions tend to have calmer wind.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900 mb-1">
                What to bring
              </h3>
              <p className="text-earth-700">
                Sunscreen, hats, water. We provide everything else. Wear
                shoes you don&apos;t mind getting sandy.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900 mb-1">
                Weather
              </h3>
              <p className="text-earth-700">
                Light rain is fine — detecting in drizzle is actually quite fun.
                We&apos;ll reschedule for free if it&apos;s properly rough.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Enquiry form */}
      <Section bg="bg-sand-50" id="enquire">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-2 text-center">
            Book a family treasure hunt
          </h2>
          <p className="text-earth-700 text-center mb-8">
            Tell us when you&apos;re thinking and how many people.
            We&apos;ll sort the rest.
          </p>
          <ExperienceEnquiryForm defaultExperience="family" />
        </div>
      </Section>
    </>
  );
}
