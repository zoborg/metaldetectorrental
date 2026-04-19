import type { Metadata } from "next";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import Section from "@/components/shared/Section";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import SchemaService from "@/components/shared/SchemaService";
import BuyEnquiryForm from "@/components/buy/BuyEnquiryForm";

export const metadata: Metadata = {
  title:
    "Try Before You Buy | Rent a Minelab Detector Before Buying | Sydney",
  description:
    "Rent a real Minelab detector for a week before you buy. Use it on a real beach or goldfield. Rental fee comes off the purchase price within 30 days.",
};

const steps = [
  {
    number: "1",
    title: "Pick your model",
    description:
      "Tell us what you're thinking about buying. We'll set you up with the closest rental model — Gold Monster 1000 for prospecting, Equinox 900 for beach and general use.",
  },
  {
    number: "2",
    title: "Rent it for a week",
    description:
      "Take it home. Take it to the beach. Take it to the bush. Use it properly — not for five minutes on a shop carpet.",
  },
  {
    number: "3",
    title: "Use it properly",
    description:
      "Dig targets. Learn the signals. Find out if you love it, hate it, or need something different. A week is enough time to actually know.",
  },
  {
    number: "4",
    title: "Decide within 30 days",
    description:
      "If you decide to buy — through us or anyone else — your rental fee comes off the purchase price. If you don't buy, you've still had a great week detecting.",
  },
];

export default function TryBeforeYouBuyPage() {
  return (
    <>
      <SchemaService
        name="Try Before You Buy — Metal Detector Rental"
        description="Rent a Minelab metal detector for a week before buying. Rental fee credited toward purchase within 30 days. Sydney Northern Beaches."
        url="/buy/try-before-you-buy"
      />

      <Section>
        <Breadcrumbs
          items={[
            { label: "Buy", href: "/buy" },
            { label: "Try before you buy" },
          ]}
        />

        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-bold text-earth-900 sm:text-5xl">
            Try before you buy: rent a Minelab for a week, then&nbsp;decide.
          </h1>
          <p className="mt-6 text-xl text-earth-700 leading-relaxed">
            Use it on a real beach or a real goldfield — not for five minutes on shop carpet. If you buy within 30 days, the rental fee comes off the price.
          </p>
        </div>
      </Section>

      {/* How it works */}
      <Section bg="bg-sand-50">
        <h2 className="font-display text-3xl font-bold text-earth-900">
          How it works
        </h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <Card key={step.number}>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-bush-600 text-white font-bold text-lg">
                {step.number}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold text-earth-900">
                {step.title}
              </h3>
              <p className="mt-3 text-sm text-earth-700 leading-relaxed">
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Why this is a big deal */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            Why this is a big deal
          </h2>
          <div className="mt-6 space-y-4 text-earth-700 leading-relaxed">
            <p>
              You can&apos;t try a detector online. You can read reviews, watch
              YouTube videos, join forums — but you won&apos;t actually know
              how a machine feels in your hands, how it responds to your local
              ground, or whether its audio drives you nuts until you&apos;ve
              used it.
            </p>
            <p>
              Most retailers will give you five minutes in the shop, waving it
              over a carpet with a buried coin. That tells you almost nothing.
              Sand behaves differently. Mineralised soil behaves differently.
              Salt water behaves differently. Five minutes is not enough.
            </p>
            <p>
              A week is enough. You&apos;ll dig real targets, learn real
              signals, and figure out whether this is the right machine for how
              you actually detect. That&apos;s the point.
            </p>
          </div>
        </div>
      </Section>

      {/* The fine print */}
      <Section bg="bg-sand-50">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            The fine print
          </h2>
          <ul className="mt-6 space-y-3 text-earth-700 leading-relaxed">
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">&bull;</span>
              <span>
                Rental fee is credited toward the purchase price of the same
                model (or the model the rental is standing in for).
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">&bull;</span>
              <span>
                You&apos;ve got 30 days from the end of your rental to decide.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">&bull;</span>
              <span>
                The credit applies whether you buy through us or through another
                retailer — just show us proof of purchase.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">&bull;</span>
              <span>
                One rental credit per purchase. Can&apos;t stack multiple
                rentals.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">&bull;</span>
              <span>
                The detector needs to come back in the condition it went out.
                Normal wear from a week of detecting is fine — smashed screens
                and missing coils are not.
              </span>
            </li>
          </ul>
        </div>
      </Section>

      {/* CTAs */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            Ready to try one?
          </h2>
          <p className="mt-4 text-earth-700 leading-relaxed">
            Pick the rental that matches what you&apos;re thinking about buying.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/rent/gold-monster-1000" size="lg">
              Rent a Gold Monster 1000 &rarr;
            </Button>
            <Button href="/rent/equinox-900" variant="secondary" size="lg">
              Rent an Equinox 900 &rarr;
            </Button>
          </div>
        </div>
      </Section>

      {/* Enquiry form */}
      <Section bg="bg-sand-50" id="enquiry">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            Not sure which model? Ask us.
          </h2>
          <p className="mt-3 text-earth-700 leading-relaxed">
            Tell us what you&apos;re planning to do and we&apos;ll point you to
            the right rental.
          </p>
          <div className="mt-8">
            <BuyEnquiryForm />
          </div>
        </div>
      </Section>
    </>
  );
}
