import type { Metadata } from "next";
import Image from "next/image";
import Section from "@/components/shared/Section";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SchemaService from "@/components/shared/SchemaService";
import Card from "@/components/ui/Card";
import { LOCATION, BUSINESS } from "@/lib/config";
import ExperienceEnquiryForm from "../ExperienceEnquiryForm";

export const metadata: Metadata = {
  title:
    "Corporate Team Event | Beach Treasure Hunt Sydney | Metal Detector Hire",
  description:
    "An offsite people don't moan about. Metal detector treasure hunt for teams of 10-60 on Freshwater Beach. Crews, maps, leaderboard. From $800.",
};

export default function CorporatePage() {
  return (
    <>
      <SchemaService
        name="Corporate Team Treasure Hunt"
        description="Corporate team building event with metal detectors on Freshwater Beach, Sydney. Teams of 10-60. Crews, maps, and a leaderboard."
        url="/experiences/corporate"
        priceFrom={800}
      />

      {/* Hero */}
      <Section bg="bg-sand-50">
        <Breadcrumbs
          items={[
            { label: "Experiences", href: "/experiences" },
            { label: "Corporate" },
          ]}
        />
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-earth-900 mb-4">
              An offsite people don&apos;t moan about.
            </h1>
            <p className="text-lg text-earth-700 leading-relaxed">
              No trust falls. No personality quizzes. Just crews, detectors, a
              beach, and a leaderboard. People who normally check their phone
              every three minutes forget it exists for two hours.
            </p>
          </div>
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src="/images/experiences/corporate-outdoor.jpg"
              alt="Corporate team doing a metal detecting treasure hunt outdoors"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </Section>

      {/* How it works */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-6">
            How it runs
          </h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900">
                Crews
              </h3>
              <p className="text-earth-700 mt-1">
                We split your group into teams of 4-6. Each crew gets two
                detectors, a treasure map, and a dig kit. They work together
                to find buried items across a marked-out section of{" "}
                {LOCATION.beach}.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900">
                Maps &amp; strategy
              </h3>
              <p className="text-earth-700 mt-1">
                Each crew gets a different map with clues. Some are
                straightforward, some need a bit of thinking. There&apos;s
                enough variety that the quiet strategist and the enthusiastic
                digger both contribute.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900">
                Leaderboard
              </h3>
              <p className="text-earth-700 mt-1">
                Points for each find, bonus points for special items. We keep
                a running tally. The competition gets surprisingly fierce —
                in a good way.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900">
                The wrap
              </h3>
              <p className="text-earth-700 mt-1">
                Final scores, winning crew announcement, and a few stories
                about the best (and worst) digs of the day. The whole thing
                runs about 2-2.5 hours.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Why Freshwater */}
      <Section bg="bg-sand-50">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-6">
            Why {LOCATION.beach}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900 mb-1">
                Easy to get to
              </h3>
              <p className="text-earth-700">
                30 minutes from the CBD. Bus from Manly or Dee Why. Parking
                along the esplanade. No one&apos;s going to complain about
                the commute.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900 mb-1">
                Space for groups
              </h3>
              <p className="text-earth-700">
                Wide beach, especially at low tide. Enough room for multiple
                crews to spread out without tripping over each other.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900 mb-1">
                Facilities
              </h3>
              <p className="text-earth-700">
                {LOCATION.name} has toilets, a kiosk, and covered areas if
                you want to do lunch after. There are cafes along the
                esplanade too.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-earth-900 mb-1">
                It looks good
              </h3>
              <p className="text-earth-700">
                If someone&apos;s taking photos for the company Slack channel,
                {LOCATION.beach} is a pretty decent backdrop.
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Logistics & pricing */}
      <Section>
        <div className="grid gap-8 md:grid-cols-2 max-w-4xl">
          <Card bg="bg-white">
            <h3 className="font-display text-xl font-bold text-earth-900 mb-4">
              Pricing
            </h3>
            <ul className="space-y-3 text-earth-700">
              <li className="flex justify-between border-b border-sand-100 pb-2">
                <span>10-20 people</span>
                <span className="font-semibold text-earth-900">$800</span>
              </li>
              <li className="flex justify-between border-b border-sand-100 pb-2">
                <span>21-40 people</span>
                <span className="font-semibold text-earth-900">$1,400</span>
              </li>
              <li className="flex justify-between border-b border-sand-100 pb-2">
                <span>41-60 people</span>
                <span className="font-semibold text-earth-900">$2,000</span>
              </li>
              <li className="flex justify-between">
                <span>60+ people</span>
                <span className="font-semibold text-earth-900">
                  Let&apos;s chat
                </span>
              </li>
            </ul>
          </Card>

          <Card bg="bg-white">
            <h3 className="font-display text-xl font-bold text-earth-900 mb-4">
              Logistics
            </h3>
            <ul className="space-y-2 text-earth-700">
              <li>
                <strong className="text-earth-900">Duration:</strong> 2-2.5
                hours including briefing and wrap-up.
              </li>
              <li>
                <strong className="text-earth-900">When:</strong> Weekdays are
                best for corporates — quieter beach. We can do weekends too.
              </li>
              <li>
                <strong className="text-earth-900">Catering:</strong> We
                don&apos;t do food, but we can recommend local options for
                lunch before or after.
              </li>
              <li>
                <strong className="text-earth-900">Weather:</strong>{" "}
                We&apos;ll reschedule for free if conditions are genuinely bad.
                Light rain? We go ahead. Aussies can handle a bit of drizzle.
              </li>
            </ul>
          </Card>
        </div>
      </Section>

      {/* What people say */}
      <Section bg="bg-sand-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-2xl font-bold text-earth-900 mb-4">
            The sell (without the hard sell)
          </h2>
          <p className="text-earth-700 leading-relaxed mb-4">
            Most corporate team events are endured, not enjoyed. This one&apos;s
            different because it&apos;s genuinely novel — almost nobody has used
            a metal detector before. There&apos;s real competition, real
            discovery, and real sun on your face. People forget they&apos;re at
            a work thing.
          </p>
          <p className="text-earth-700 leading-relaxed">
            If you need to justify it to someone: it builds communication, it
            requires teamwork, it gets people away from screens. But honestly,
            the real reason to do it is that it&apos;s fun and people will
            actually want to come.
          </p>
        </div>
      </Section>

      {/* Enquiry form */}
      <Section id="enquire">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-2 text-center">
            Enquire about a corporate event
          </h2>
          <p className="text-earth-700 text-center mb-8">
            Tell us your team size, preferred dates, and any requirements.
            We&apos;ll put together a plan and get back to you within 24 hours.
          </p>
          <ExperienceEnquiryForm defaultExperience="corporate" />
        </div>
      </Section>
    </>
  );
}
