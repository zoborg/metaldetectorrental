import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/shared/Section";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import DetectorPage from "@/components/rental/DetectorPage";
import TryBeforeYouBuyBanner from "@/components/buy/TryBeforeYouBuyBanner";
import { goldMonster1000 } from "@/content/detectors/gold-monster-1000";

export const metadata: Metadata = {
  title: goldMonster1000.metaTitle,
  description: goldMonster1000.metaDescription,
};

export default function GoldMonster1000Page() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Rent", href: "/rent" },
            { label: "Gold Monster 1000" },
          ]}
        />
      </div>

      <DetectorPage detector={goldMonster1000}>
        {/* Free kit */}
        <Section>
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-earth-900">
              The free kit
            </h2>
            <p className="mt-4 text-earth-700 leading-relaxed">
              Every weekend rental or longer comes with everything you need to
              pan for gold. No extra charge. Just bring it all back.
            </p>
            <ul className="mt-6 space-y-3">
              {goldMonster1000.freeKit.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 text-gold-500">&#9679;</span>
                  <span className="text-earth-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        {/* New to prospecting */}
        <Section bg="bg-sand-50">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-earth-900">
              New to prospecting?
            </h2>
            <p className="mt-4 text-lg text-earth-700 leading-relaxed">
              Most people who rent this detector have never used one before.
              That&apos;s completely fine. We&apos;ll spend 15 minutes with you
              at pickup, running through the controls on the beach so
              you&apos;re confident before you drive out.
            </p>
            <p className="mt-4 text-lg text-earth-700 leading-relaxed">
              Heading to Hill End? Read our{" "}
              <Link
                href="/guides/hill-end-gold-prospecting"
                className="font-semibold text-bush-600 underline hover:text-bush-700"
              >
                Hill End prospecting guide
              </Link>{" "}
              — it covers where to go, what you need, and how to get the most
              out of a weekend trip.
            </p>
          </div>
        </Section>
      </DetectorPage>

      {/* Custom TryBeforeYouBuy messaging */}
      <Section bg="bg-surf-600">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Considering buying a Gold Monster?
          </h2>
          <p className="mt-6 text-lg text-white/90 leading-relaxed">
            Rent this one for a week, take it to Hill End, and if you decide to
            buy, the rental comes off the price.
          </p>
          <div className="mt-8">
            <Link
              href="/buy/try-before-you-buy"
              className="inline-flex items-center justify-center rounded-md border-2 border-white px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-white hover:text-surf-700"
            >
              Learn more &rarr;
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
