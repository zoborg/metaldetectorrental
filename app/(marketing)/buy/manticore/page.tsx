import type { Metadata } from "next";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import Section from "@/components/shared/Section";
import BuyEnquiryForm from "@/components/buy/BuyEnquiryForm";
import TryBeforeYouBuyBanner from "@/components/buy/TryBeforeYouBuyBanner";

export const metadata: Metadata = {
  title: "Minelab Manticore | Buy Advice & Try Before You Buy | Sydney",
  description:
    "Considering the Minelab Manticore? Rent an Equinox 900 first, use it on a real beach, then decide. Honest buying advice from Sydney's Northern Beaches.",
};

export default function ManticorePage() {
  return (
    <>
      <Section>
        <Breadcrumbs
          items={[
            { label: "Buy", href: "/buy" },
            { label: "Manticore" },
          ]}
        />

        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-bold text-earth-900 sm:text-5xl">
            Minelab Manticore
          </h1>
          <p className="mt-4 text-xl text-earth-700">
            Minelab&apos;s mid-range multi-frequency detector. Around $3,500.
          </p>
        </div>
      </Section>

      {/* What it is */}
      <Section bg="bg-sand-50">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            The Equinox&apos;s bigger sibling
          </h2>
          <div className="mt-6 space-y-4 text-earth-700 leading-relaxed">
            <p>
              The Manticore is the Equinox 900&apos;s bigger sibling. Same
              multi-frequency technology, but with better target separation,
              a sharper display, and 2D target identification that gives you
              more information before you dig.
            </p>
            <p>
              Rent the Equinox 900 for a week first — take it to Freshwater, or
              Curl Curl, or wherever you like. If you find yourself wanting
              more discrimination, better audio, or just more control, the
              Manticore is the natural next step.
            </p>
            <p>
              If the Equinox does everything you need? Save yourself $2,000.
              We&apos;ll tell you that too.
            </p>
          </div>
        </div>
      </Section>

      {/* Who it's for */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            Who it&apos;s for
          </h2>
          <ul className="mt-6 space-y-4 text-earth-700 leading-relaxed">
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">&bull;</span>
              <span>
                <strong>Beach hunters who want more.</strong> You&apos;ve used
                an Equinox or similar and you&apos;re hitting the limits of its
                discrimination. The Manticore&apos;s 2D ID is a genuine step
                up.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">&bull;</span>
              <span>
                <strong>Jewellery hunters.</strong> If you&apos;re specifically
                after gold rings and chains in trashy ground, the Manticore
                separates targets better than anything else in its price range.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">&bull;</span>
              <span>
                <strong>People who want one detector that does it all.</strong>
                {" "}Beach, park, relic hunting — the Manticore handles all of
                it well. It&apos;s not the best gold prospecting detector (that&apos;s
                the GPZ), but for everything else it&apos;s hard to beat.
              </span>
            </li>
          </ul>
        </div>
      </Section>

      {/* How we can help */}
      <Section bg="bg-sand-50">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            How we can help
          </h2>
          <ul className="mt-6 space-y-4 text-earth-700 leading-relaxed">
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">&bull;</span>
              <span>
                <strong>Rent an Equinox 900.</strong> It&apos;s the closest
                model we have. Use it for a week on a real beach. You&apos;ll
                know pretty quickly whether you need more.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">&bull;</span>
              <span>
                <strong>Beach demo at Freshwater.</strong> We&apos;ll show you
                how multi-frequency works on wet and dry sand, and talk through
                what the Manticore adds.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">&bull;</span>
              <span>
                <strong>Honest comparison.</strong> We&apos;ll walk you through
                the differences between the Equinox 900 and the Manticore and
                help you figure out if the extra $2k is worth it for how
                you&apos;ll use it.
              </span>
            </li>
          </ul>
        </div>
      </Section>

      <TryBeforeYouBuyBanner />

      {/* Enquiry form */}
      <Section id="enquiry">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            Want to talk about the Manticore?
          </h2>
          <p className="mt-3 text-earth-700 leading-relaxed">
            Send us a message. We&apos;ll give you a straight answer about
            whether it&apos;s the right pick for you.
          </p>
          <div className="mt-8">
            <BuyEnquiryForm modelInterest="Manticore" />
          </div>
        </div>
      </Section>
    </>
  );
}
