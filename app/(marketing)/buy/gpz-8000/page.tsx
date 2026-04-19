import type { Metadata } from "next";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import Section from "@/components/shared/Section";
import Card from "@/components/ui/Card";
import BuyEnquiryForm from "@/components/buy/BuyEnquiryForm";
import TryBeforeYouBuyBanner from "@/components/buy/TryBeforeYouBuyBanner";

export const metadata: Metadata = {
  title: "Minelab GPZ 8000 | Buy Advice & Try Before You Buy | Sydney",
  description:
    "Thinking about the Minelab GPZ 8000? Honest buying advice from people who actually use it. Rent a Gold Monster first, then decide. Sydney's Northern Beaches.",
};

export default function GPZ8000Page() {
  return (
    <>
      <Section>
        <Breadcrumbs
          items={[
            { label: "Buy", href: "/buy" },
            { label: "GPZ 8000" },
          ]}
        />

        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-bold text-earth-900 sm:text-5xl">
            Minelab GPZ 8000
          </h1>
          <p className="mt-4 text-xl text-earth-700">
            Minelab&apos;s flagship gold detector. Around $15,000.
          </p>
        </div>
      </Section>

      {/* What it is */}
      <Section bg="bg-sand-50">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            What it is
          </h2>
          <div className="mt-6 space-y-4 text-earth-700 leading-relaxed">
            <p>
              The GPZ 8000 is the best gold detector Minelab makes. It&apos;s
              not the best <em>metal</em> detector for everything — it&apos;s
              specifically designed for finding gold nuggets at depth, in
              mineralised ground, in the Australian bush.
            </p>
            <p>
              In our experience, people looking at this detector fall into
              three categories:
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <Card>
              <h3 className="font-display text-lg font-bold text-earth-900">
                Graduating from a Gold Monster
              </h3>
              <p className="mt-3 text-sm text-earth-700 leading-relaxed">
                You&apos;ve been out with a Gold Monster 1000 for a season or
                two. You&apos;re finding small stuff but you know there&apos;s
                deeper gold you&apos;re missing. You know what you&apos;re
                doing. The GPZ 8000 is the logical next step.
              </p>
            </Card>

            <Card>
              <h3 className="font-display text-lg font-bold text-earth-900">
                New but well-funded
              </h3>
              <p className="mt-3 text-sm text-earth-700 leading-relaxed">
                You&apos;ve got the budget and you want the best from day one.
                We get it. But here&apos;s the honest truth: a $15,000 detector
                won&apos;t teach you how to read ground, pick a site, or
                interpret signals. You&apos;ll get better results starting with
                a Gold Monster for six months than jumping straight to a GPZ.
                Seriously.
              </p>
            </Card>

            <Card>
              <h3 className="font-display text-lg font-bold text-earth-900">
                Upgrading from a GPZ 7000
              </h3>
              <p className="mt-3 text-sm text-earth-700 leading-relaxed">
                You already know what you&apos;re getting. The 8000 has better
                depth, better sensitivity in tough ground, and a few ergonomic
                improvements. If your 7000 has served you well, the upgrade
                makes sense.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      {/* How we can help */}
      <Section>
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            How we can help
          </h2>
          <ul className="mt-6 space-y-4 text-earth-700 leading-relaxed">
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">&bull;</span>
              <span>
                <strong>Have a chat.</strong> We&apos;ll talk through what
                you&apos;re actually planning to do and whether the GPZ 8000 is
                the right call. Sometimes it is. Sometimes it isn&apos;t.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">&bull;</span>
              <span>
                <strong>Rent a Gold Monster 1000 first.</strong> If
                you&apos;re new to prospecting, spend a weekend in the bush with
                our Gold Monster rental. It&apos;ll teach you the fundamentals
                and help you figure out if this hobby is for you — before you
                spend $15k.
              </span>
            </li>
            <li className="flex gap-3">
              <span className="mt-1 text-bush-600 font-bold">&bull;</span>
              <span>
                <strong>Sourcing help.</strong> We&apos;re not an authorised
                Minelab dealer yet, but we know the landscape. We can point you
                to reputable sellers and help you avoid the dodgy ones.
              </span>
            </li>
          </ul>
        </div>
      </Section>

      <TryBeforeYouBuyBanner />

      {/* Enquiry form */}
      <Section bg="bg-sand-50" id="enquiry">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            Thinking about the GPZ 8000?
          </h2>
          <p className="mt-3 text-earth-700 leading-relaxed">
            Drop us a line. We&apos;ll give you an honest opinion — even if
            that opinion is &quot;don&apos;t buy it yet.&quot;
          </p>
          <div className="mt-8">
            <BuyEnquiryForm modelInterest="GPZ 8000" />
          </div>
        </div>
      </Section>
    </>
  );
}
