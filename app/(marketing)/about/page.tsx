import type { Metadata } from "next";
import Section from "@/components/shared/Section";
import Container from "@/components/shared/Container";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { LOCATION, BUSINESS } from "@/lib/config";

export const metadata: Metadata = {
  title: "About Jamie Scott | Metal Detector Hire Sydney",
  description:
    "Metal Detector Hire started after a family Easter trip to the NSW goldfields. Jamie Scott couldn't find a detector to rent in Sydney — so he started his own business.",
};

export default function AboutPage() {
  return (
    <>
      <Section>
        <Container narrow>
          <Breadcrumbs items={[{ label: "About" }]} />
          <h1 className="font-display text-4xl font-bold text-earth-900 md:text-5xl mb-8">
            How a family camping trip turned into a business.
          </h1>

          {/* Owner photo placeholder */}
          <div className="mb-10 rounded-lg bg-sand-100 flex items-center justify-center h-64 md:h-80 text-earth-700/50 text-sm">
            Jamie at {LOCATION.name} — photo coming soon
          </div>

          <div className="max-w-none space-y-6 text-earth-700 text-lg leading-relaxed">
            <h2 className="font-display text-2xl font-semibold text-earth-900">
              The goldfields trip
            </h2>
            <p>
              One Easter I took my family out to the New South Wales goldfields
              for a weekend of camping and gold prospecting with the kids. I had
              a $100 metal detector I&apos;d bought from Aldi — figured
              that&apos;d do the job.
            </p>
            <p>
              On the way through Mudgee we stopped at a prospecting shop and
              picked up some gold pans and sieves. The owners told me about the
              Minelab Gold Monster 1000 — a proper prospecting detector — and
              that they rented them out.
            </p>
            <p>
              The Aldi detector was fine for the kids on the beach or in a park,
              but out on the goldfields the heavily mineralised ground meant it
              was basically useless. Still, the kids loved panning and we had a
              brilliant weekend.
            </p>

            <h2 className="font-display text-2xl font-semibold text-earth-900 pt-4">
              No detector rental in Sydney
            </h2>
            <p>
              I was keen to go back without the kids and have a proper crack at
              it. For my birthday I was going to rent a Gold Monster from the
              shop in Mudgee — but then I thought, why not just pick one up in
              Sydney before I leave?
            </p>
            <p>
              That&apos;s when I realised: there wasn&apos;t a metal detector
              rental shop in Sydney. Not one. So I decided to start my own —
              initially as a hobby business.
            </p>

            <h2 className="font-display text-2xl font-semibold text-earth-900 pt-4">
              Three detectors, three use cases
            </h2>
            <p>
              I started with the Gold Monster 1000 for prospecting. Then I added
              the Go-Find 66 — an entry-level detector that could be rented out
              cheaper and still works well on a dry sand beach.
            </p>
            <p>
              The Equinox 900 came next because someone contacted me after
              losing a bracelet when they swam off the back of a boat. They
              needed something fully waterproof, so I bought the Equinox 900 —
              waterproof to 5 metres. They found the bracelet, and since then
              it&apos;s been a great addition because it also works really well
              as a prospecting detector with its built-in prospecting mode.
            </p>

            <h2 className="font-display text-2xl font-semibold text-earth-900 pt-4">
              The location
            </h2>
            <p>
              I&apos;m the caretaker at {LOCATION.name}, right on{" "}
              {LOCATION.beach}. Not &ldquo;near&rdquo; the beach — literally 20
              paces from the sand. It&apos;s on{" "}
              {LOCATION.region}, between Manly and Curl Curl. You pick up, I
              walk you down to the beach, we do a quick demo, and you&apos;re
              off.
            </p>

            <h2 className="font-display text-2xl font-semibold text-earth-900 pt-4">
              What you get
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Three Minelab detectors — Go-Find 66, Gold Monster 1000, and
                Equinox 900
              </li>
              <li>
                A 10–15 minute demo on the beach so you know what
                you&apos;re doing before you leave
              </li>
              <li>
                Honest advice on which detector suits what you&apos;re after
              </li>
              <li>
                A real person to text or call if you get stuck out in the field
              </li>
              <li>No courier, no shipping — face-to-face only</li>
            </ul>

            <h2 className="font-display text-2xl font-semibold text-earth-900 pt-4">
              What you don&apos;t get
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Pressure to upgrade or extend</li>
              <li>
                Fake &ldquo;limited time&rdquo; offers or countdown timers
              </li>
              <li>Upsells on accessories you don&apos;t need</li>
              <li>Corporate runaround — it&apos;s just me</li>
            </ul>
          </div>
        </Container>
      </Section>

      {/* Success stories */}
      <Section bg="bg-sand-100">
        <Container narrow>
          <h2 className="font-display text-3xl font-bold text-earth-900 mb-4">
            Why this is worth doing.
          </h2>
          <p className="text-lg text-earth-700 mb-8 leading-relaxed">
            A lot of people come to me because they&apos;ve lost something
            precious. They&apos;re often stressed and not sure if a detector
            will even work. Although some searches are unsuccessful, when
            someone comes back and shows me the ring or the bracelet they
            found — something sentimental, something irreplaceable — that&apos;s
            priceless. Being part of that journey, when someone&apos;s almost
            given up hope, is a really nice thing.
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <Card bg="bg-white">
              <p className="text-gold-500 font-display font-semibold text-lg mb-3">
                The engagement ring
              </p>
              <p className="text-earth-700 leading-relaxed">
                A couple had just got engaged. She was putting sunscreen on at
                the beach, and the ring slipped off her finger, bounced off a
                rock, and landed somewhere in the dry sand. They had no idea
                where it bounced to. They searched for about two hours with a
                Go-Find 66 and were almost ready to give up — and then her
                fiance found it. They were over the moon. You&apos;ve only just
                got engaged, you&apos;ve only just got the ring, and then to
                lose it — devastating. Getting it back was everything.
              </p>
            </Card>

            <Card bg="bg-white">
              <p className="text-gold-500 font-display font-semibold text-lg mb-3">
                The grandmother&apos;s bracelet
              </p>
              <p className="text-earth-700 leading-relaxed">
                Someone lost a bracelet off the back of a boat — a piece that
                had been passed down from their grandmother and had been in the
                family for a long time. This was actually why I bought the
                Equinox 900 in the first place — they needed something that
                could go underwater. They found the bracelet, and they were
                overjoyed. Something like that is priceless. You can&apos;t
                replace a family heirloom.
              </p>
            </Card>
          </div>
        </Container>
      </Section>

      <Section>
        <Container narrow>
          <div className="border-t border-sand-200 pt-8">
            <p className="text-lg text-earth-700 leading-relaxed">
              If you&apos;ve got questions or just want to have a chat about
              detectors, give me a call or text on{" "}
              <a
                href={`tel:${BUSINESS.phoneInternational}`}
                className="font-semibold text-bush-600 hover:text-bush-700"
              >
                {BUSINESS.phone}
              </a>
              .
            </p>
            <p className="mt-1 text-earth-700/70">— {BUSINESS.owner}</p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/contact">Get in touch</Button>
            <Button href="/rent" variant="secondary">
              See the detectors
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
