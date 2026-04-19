import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Section from "@/components/shared/Section";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import TryBeforeYouBuyBanner from "@/components/buy/TryBeforeYouBuyBanner";
import { LOCATION } from "@/lib/config";
import { detectors } from "@/lib/detectors";
import SchemaFAQ from "@/components/shared/SchemaFAQ";

export const metadata: Metadata = {
  title:
    "Rent a Metal Detector Sydney | From $50/day",
  description:
    "Rent a Minelab metal detector in Sydney from $50/day. Three models for beach, gold prospecting and underwater. Pickup from Freshwater Surf Club with a free demo.",
};

const faqs = [
  {
    q: "What's the deposit?",
    a: "It depends on the detector. The Go-Find 66 is $100, the Gold Monster 1000 and Equinox 900 are $250 each. We collect it at pickup (cash or card) and refund it in full when you bring everything back in good condition.",
  },
  {
    q: "Do I need a licence?",
    a: "No. There's no licence required to use a metal detector in NSW. Some national parks and heritage sites have restrictions — we'll let you know which spots to avoid when you pick up.",
  },
  {
    q: "What if I damage it?",
    a: "Normal wear and tear is fine — these are outdoor tools. If something breaks during normal use, we'll sort it out. If you lose the detector or damage it through negligence, we'll use the deposit to cover repairs or replacement costs. We're fair about it.",
  },
];

const faqItems = faqs.map((faq) => ({
  question: faq.q,
  answer: faq.a,
}));

export default function RentPage() {
  return (
    <>
      <SchemaFAQ items={faqItems} />

      {/* Hero */}
      <Section>
        <Breadcrumbs items={[{ label: "Rent" }]} />
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl font-bold text-earth-900 md:text-5xl">
            Rent a Minelab detector from $50/day
          </h1>
          <p className="mt-6 text-xl text-earth-700 leading-relaxed">
            Three models. All maintained. Pickup from{" "}
            {LOCATION.name} with a free demo on the sand before you leave.
          </p>
        </div>
      </Section>

      {/* Detector cards */}
      <Section bg="bg-sand-50">
        <div className="space-y-16">
          {detectors.map((detector, i) => {
            const imageFirst = i % 2 === 0;
            return (
              <Card key={detector.slug} className="overflow-hidden p-0">
                <div
                  className={`grid md:grid-cols-2 ${
                    imageFirst ? "" : "md:[direction:rtl]"
                  }`}
                >
                  <div className="relative aspect-[4/3] bg-sand-100 md:aspect-auto md:min-h-[320px]">
                    <Image
                      src={detector.image}
                      alt={detector.name}
                      fill
                      className="object-contain p-8"
                    />
                  </div>
                  <div className="p-8 md:[direction:ltr]">
                    <h2 className="font-display text-2xl font-bold text-earth-900">
                      {detector.name}
                    </h2>
                    <p className="mt-2 text-earth-700">{detector.tagline}</p>

                    <ul className="mt-4 space-y-2">
                      {detector.goodFor.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-earth-700"
                        >
                          <span className="mt-0.5 text-bush-600">&#10003;</span>
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-earth-700">
                      <span className="font-semibold">
                        From ${detector.priceFrom}/day
                      </span>
                      <span className="text-earth-700/50">|</span>
                      <span>${detector.deposit} deposit</span>
                    </div>

                    <div className="mt-6">
                      <Button href={`/rent/${detector.slug}`}>
                        {detector.shortName} details &rarr;
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Quick comparison */}
      <Section>
        <div className="mx-auto max-w-4xl">
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-8">
            Quick comparison
          </h2>
          <div className="overflow-x-auto rounded-lg border border-sand-200">
            <table className="w-full text-sm text-earth-700">
              <thead>
                <tr className="bg-sand-100">
                  <th className="px-4 py-3 text-left font-display font-semibold text-earth-900"></th>
                  <th className="px-4 py-3 text-left font-display font-semibold text-earth-900">
                    <Link href="/rent/go-find-66" className="text-bush-600 hover:text-bush-700 underline">Go-Find 66</Link>
                  </th>
                  <th className="px-4 py-3 text-left font-display font-semibold text-earth-900">
                    <Link href="/rent/gold-monster-1000" className="text-bush-600 hover:text-bush-700 underline">Gold Monster 1000</Link>
                  </th>
                  <th className="px-4 py-3 text-left font-display font-semibold text-earth-900">
                    <Link href="/rent/equinox-900" className="text-bush-600 hover:text-bush-700 underline">Equinox 900</Link>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-sand-200">
                  <td className="px-4 py-3 font-semibold text-earth-900">Best for</td>
                  <td className="px-4 py-3">Beaches, parks, kids</td>
                  <td className="px-4 py-3">Gold prospecting</td>
                  <td className="px-4 py-3">Underwater, wet sand</td>
                </tr>
                <tr className="border-t border-sand-200 bg-sand-50">
                  <td className="px-4 py-3 font-semibold text-earth-900">Waterproof</td>
                  <td className="px-4 py-3">No</td>
                  <td className="px-4 py-3">Coil only</td>
                  <td className="px-4 py-3">Yes (5m)</td>
                </tr>
                <tr className="border-t border-sand-200">
                  <td className="px-4 py-3 font-semibold text-earth-900">Day rate</td>
                  <td className="px-4 py-3">$50</td>
                  <td className="px-4 py-3">$100</td>
                  <td className="px-4 py-3">$100</td>
                </tr>
                <tr className="border-t border-sand-200 bg-sand-50">
                  <td className="px-4 py-3 font-semibold text-earth-900">Weekend</td>
                  <td className="px-4 py-3">$100</td>
                  <td className="px-4 py-3">$150</td>
                  <td className="px-4 py-3">$150</td>
                </tr>
                <tr className="border-t border-sand-200">
                  <td className="px-4 py-3 font-semibold text-earth-900">Week</td>
                  <td className="px-4 py-3">$150</td>
                  <td className="px-4 py-3">$250</td>
                  <td className="px-4 py-3">$250</td>
                </tr>
                <tr className="border-t border-sand-200 bg-sand-50">
                  <td className="px-4 py-3 font-semibold text-earth-900">Deposit</td>
                  <td className="px-4 py-3">$100</td>
                  <td className="px-4 py-3">$250</td>
                  <td className="px-4 py-3">$250</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="mt-6 rounded-lg bg-sand-50 border border-sand-200 p-5">
            <p className="font-display font-semibold text-earth-900 mb-2">Not sure?</p>
            <p className="text-earth-700 leading-relaxed">
              The Go-Find 66 is right for most beach and park searches. If you&apos;re
              heading to the goldfields, grab the Gold Monster. If you need to go
              underwater or into wet sand, the Equinox 900 is the one.
            </p>
          </div>
        </div>
      </Section>

      {/* Goldfields section */}
      <Section>
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            Going to the goldfields?
          </h2>
          <p className="mt-4 text-lg text-earth-700 leading-relaxed">
            We get it. You&apos;re driving three or four hours to Hill End or
            Sofala, and you don&apos;t want to pay for a day you&apos;re
            spending on the road.
          </p>
          <p className="mt-4 text-lg text-earth-700 leading-relaxed">
            Your pickup and drop-off days don&apos;t count as full days. Pick
            up Thursday arvo, drop back Tuesday morning — that&apos;s a long
            weekend rate, not five days. We&apos;re not in the business of
            nickel-and-diming you for travel time.
          </p>
        </div>
      </Section>

      {/* TryBeforeYouBuy */}
      <TryBeforeYouBuyBanner />

      {/* FAQ */}
      <Section bg="bg-sand-50" id="faq">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            Common questions
          </h2>
          <dl className="mt-8 space-y-8">
            {faqs.map((faq) => (
              <div key={faq.q}>
                <dt className="font-display text-lg font-semibold text-earth-900">
                  {faq.q}
                </dt>
                <dd className="mt-2 text-earth-700 leading-relaxed">
                  {faq.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
    </>
  );
}
