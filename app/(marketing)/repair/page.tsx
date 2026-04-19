import type { Metadata } from "next";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import Section from "@/components/shared/Section";
import Card from "@/components/ui/Card";
import SchemaService from "@/components/shared/SchemaService";
import RepairEnquiryForm from "./RepairEnquiryForm";

export const metadata: Metadata = {
  title:
    "Metal Detector Repair Sydney | Honest Minelab Triage | Freshwater",
  description:
    "Detector not working? We triage common Minelab issues at Freshwater Beach, Sydney. Honest about what we can and can't fix.",
};

const commonIssues = [
  {
    title: "No power",
    description:
      "Won't turn on, or turns on then dies. Often a battery issue, a corroded contact, or a firmware glitch. We'll check the obvious stuff before you send it to Adelaide.",
  },
  {
    title: "False signals",
    description:
      "Beeping at nothing, chattering constantly, or giving random target IDs. Could be interference, ground balance settings, or a coil issue. We can usually sort this out.",
  },
  {
    title: "Coil not detecting",
    description:
      "Detector turns on fine but the coil isn't picking up targets. Could be a cable issue, a connector problem, or the coil itself. We'll test with a known-good coil if we have one that fits.",
  },
  {
    title: "Display issues",
    description:
      "Screen flickering, dead pixels, or display cutting out. Sometimes it's a loose ribbon cable. Sometimes the screen is cooked. We'll have a look.",
  },
  {
    title: "Water damage",
    description:
      "Went deeper than it should have, or a seal failed. Water inside electronics is never great, but sometimes we can dry it out and get it going again. No promises.",
  },
];

export default function RepairPage() {
  return (
    <>
      <SchemaService
        name="Metal Detector Triage & Repair — Sydney"
        description="Honest triage of common Minelab metal detector issues. Freshwater Beach, Sydney's Northern Beaches."
        url="/repair"
      />

      <Section>
        <Breadcrumbs items={[{ label: "Repair" }]} />

        <div className="max-w-3xl">
          <h1 className="font-display text-4xl font-bold text-earth-900 sm:text-5xl">
            Is your detector not&nbsp;working?
          </h1>
          <p className="mt-6 text-xl text-earth-700 leading-relaxed">
            We&apos;re not a repair shop. But we might be able to help before
            you ship it to Adelaide.
          </p>
        </div>
      </Section>

      {/* The state of things */}
      <Section bg="bg-sand-50">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            The state of things
          </h2>
          <div className="mt-6 space-y-4 text-earth-700 leading-relaxed">
            <p>
              There&apos;s no dedicated metal detector repair shop in Sydney.
              If your Minelab has a serious problem, it goes to the Minelab
              service centre in Adelaide. That means postage, wait times, and
              usually a bill that makes you wince.
            </p>
            <p>
              But here&apos;s the thing: a lot of the issues people think are
              terminal are actually pretty basic. Wrong settings, corroded
              battery contacts, a loose coil cable, or a firmware update that
              got interrupted. We see this stuff all the time with our rental
              gear.
            </p>
            <p>
              We&apos;ll have a look at your detector, test the obvious things,
              and give you an honest assessment. If it&apos;s something simple,
              we might be able to sort it out on the spot. If it needs to go to
              Minelab, we&apos;ll tell you that too — and we&apos;ll help you
              figure out whether it&apos;s worth the repair cost.
            </p>
          </div>
        </div>
      </Section>

      {/* Common issues */}
      <Section>
        <div className="max-w-4xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            Common issues we triage
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {commonIssues.map((issue) => (
              <Card key={issue.title}>
                <h3 className="font-display text-lg font-bold text-earth-900">
                  {issue.title}
                </h3>
                <p className="mt-3 text-sm text-earth-700 leading-relaxed">
                  {issue.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      {/* What we can't do */}
      <Section bg="bg-sand-50">
        <div className="max-w-3xl">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            What we can&apos;t do (yet)
          </h2>
          <div className="mt-6 space-y-4 text-earth-700 leading-relaxed">
            <p>
              We&apos;re being upfront about this because nobody else seems to
              be:
            </p>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="mt-1 text-alert-600 font-bold">&bull;</span>
                <span>
                  We&apos;re not authorised Minelab repair agents. We can&apos;t
                  do warranty work.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-alert-600 font-bold">&bull;</span>
                <span>
                  We don&apos;t have spare parts on hand. If your screen is
                  cracked or your coil is physically damaged, it needs to go to
                  Minelab.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-alert-600 font-bold">&bull;</span>
                <span>
                  We can&apos;t do board-level repairs. If it&apos;s a component
                  failure, it&apos;s beyond what we can help with.
                </span>
              </li>
              <li className="flex gap-3">
                <span className="mt-1 text-alert-600 font-bold">&bull;</span>
                <span>
                  We mostly know Minelab gear. If you&apos;ve got a Garrett or
                  an XP Deus, we can try the basics but we&apos;re not the
                  experts.
                </span>
              </li>
            </ul>
            <p>
              What we <em>can</em> do is save you a trip to Adelaide for
              problems that turn out to be simple. And if it does need to go in,
              we&apos;ll help you figure out whether the repair cost makes sense
              versus buying something new.
            </p>
          </div>
        </div>
      </Section>

      {/* Enquiry form */}
      <Section id="enquiry">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-3xl font-bold text-earth-900">
            Tell us what&apos;s going on
          </h2>
          <p className="mt-3 text-earth-700 leading-relaxed">
            Describe the problem and we&apos;ll let you know if it&apos;s
            something we can help with. No charge for the initial chat.
          </p>
          <div className="mt-8">
            <RepairEnquiryForm />
          </div>
        </div>
      </Section>
    </>
  );
}
