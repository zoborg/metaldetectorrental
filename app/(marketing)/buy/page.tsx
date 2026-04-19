import type { Metadata } from "next";
import Image from "next/image";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import Section from "@/components/shared/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import TryBeforeYouBuyBanner from "@/components/buy/TryBeforeYouBuyBanner";
import BuyEnquiryForm from "@/components/buy/BuyEnquiryForm";

export const metadata: Metadata = {
  title:
    "Buy a Metal Detector in Sydney | Minelab Specialist Advice | Freshwater",
  description:
    "Honest buying advice for Minelab detectors in Sydney. Try before you buy with real beach and goldfield rentals. GPZ 8000, Manticore, Equinox — no sales pressure.",
};

const models = [
  {
    name: "Minelab GPZ 8000",
    price: "~$15,000",
    href: "/buy/gpz-8000",
    description:
      "Minelab's flagship gold detector. If you're serious about prospecting and you've already used a Gold Monster, this is the endgame.",
  },
  {
    name: "Minelab Manticore",
    price: "~$3,500",
    href: "/buy/manticore",
    description:
      "The Equinox 900's bigger sibling. Multi-frequency, waterproof, and genuinely better discrimination. The sweet spot for beach hunters.",
  },
  {
    name: "Higher-end Equinox variants",
    price: "~$1,200–$1,800",
    href: "/rent",
    description:
      "Already using a basic Equinox? There are higher-spec models worth considering. Rent ours for a week and see if the upgrade matters to you.",
  },
];

export default function BuyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-earth-900 text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/buy/placeholder-highend.jpg"
            alt="High-end Minelab metal detector"
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
          <Breadcrumbs items={[{ label: "Buy" }]} />
          <h1 className="font-display text-4xl font-bold sm:text-5xl lg:text-6xl">
            Buy a Minelab detector in Sydney — with honest advice first.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/80 leading-relaxed">
            There&apos;s no proper Minelab specialist in Sydney. No one who
            actually uses the gear, knows the beaches, and can give you a
            straight opinion before you drop thousands. We&apos;re changing
            that.
          </p>
        </div>
      </section>

      {/* The honest state of things */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            The honest state of things
          </h2>
          <div className="mt-6 space-y-4 text-earth-700 leading-relaxed">
            <p>
              We&apos;re not an authorised Minelab reseller. Not yet. We&apos;re
              working on it, but we want to be upfront about where things stand
              right now.
            </p>
            <p>
              What we <em>can</em> do is something no retailer in Sydney
              currently offers: let you use the actual detector — on a real
              beach, for a real week — before you decide to buy one. We have
              rental models you can take out. We do beach demos at Freshwater.
              And if you decide to buy within 30 days of your rental, the rental
              fee comes off the price.
            </p>
            <p>
              We&apos;re not going to pressure you. If you&apos;re not ready,
              that&apos;s fine. If the wrong model is the one you&apos;re
              looking at, we&apos;ll tell you. The goal is to make sure you
              spend your money well.
            </p>
          </div>
        </div>
      </Section>

      {/* Model cards */}
      <Section bg="bg-sand-50">
        <h2 className="font-display text-3xl font-bold text-earth-900">
          Models worth talking about
        </h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {models.map((model) => (
            <Card key={model.name} className="flex flex-col justify-between">
              <div>
                <h3 className="font-display text-xl font-bold text-earth-900">
                  {model.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-bush-600">
                  {model.price}
                </p>
                <p className="mt-4 text-earth-700 leading-relaxed">
                  {model.description}
                </p>
              </div>
              <div className="mt-6">
                <Button href={model.href} variant="secondary" size="sm">
                  Learn more &rarr;
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* Try before you buy banner */}
      <TryBeforeYouBuyBanner />

      {/* Why buy through us */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            Why buy through us (eventually)
          </h2>
          <ul className="mt-6 space-y-4 text-earth-700 leading-relaxed">
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">1.</span>
              <span>
                <strong>We use the gear.</strong> Every detector we recommend is
                one we&apos;ve taken to the beach or the goldfields ourselves.
                We&apos;re not reading spec sheets at you.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">2.</span>
              <span>
                <strong>Try before you buy.</strong> Rent the closest model for
                a week. If you buy within 30 days, the rental fee comes off the
                price. No other retailer in Sydney does this.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">3.</span>
              <span>
                <strong>Beach demos at Freshwater.</strong> We&apos;ll show you
                how to use it properly — on actual sand, not carpet in a shop.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">4.</span>
              <span>
                <strong>Honest pushback.</strong> If you&apos;re looking at the
                wrong model, or you&apos;re not ready to spend $15k, we&apos;ll
                tell you. We&apos;d rather you buy the right thing later than
                the wrong thing now.
              </span>
            </li>
          </ul>
        </div>
      </Section>

      {/* Enquiry form */}
      <Section bg="bg-sand-50" id="enquiry">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            Tell us what you&apos;re after
          </h2>
          <p className="mt-3 text-earth-700 leading-relaxed">
            Drop us a line — what you want to detect, where, and your budget.
            We&apos;ll come back with honest advice. No obligation, no sales pitch.
          </p>
          <div className="mt-8">
            <BuyEnquiryForm />
          </div>
        </div>
      </Section>
    </>
  );
}
