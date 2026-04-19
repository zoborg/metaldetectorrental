import type { Metadata } from "next";
import Section from "@/components/shared/Section";
import Container from "@/components/shared/Container";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import Button from "@/components/ui/Button";
import { LOCATION, BUSINESS } from "@/lib/config";

export const metadata: Metadata = {
  title: "About Us | Metal Detector Hire Sydney | Freshwater Surf Club",
  description:
    "One-person metal detector rental business based at Freshwater Surf Club on Sydney's Northern Beaches. Three Minelab detectors, a free demo on the sand, and honest advice.",
};

export default function AboutPage() {
  return (
    <>
      <Section>
        <Container narrow>
          <Breadcrumbs items={[{ label: "About" }]} />
          <h1 className="font-display text-4xl font-bold text-earth-900 md:text-5xl mb-8">
            One bloke, three detectors, Freshwater&nbsp;Beach.
          </h1>

          {/* Owner photo placeholder */}
          <div className="mb-10 rounded-lg bg-sand-100 flex items-center justify-center h-64 md:h-80 text-earth-700/50 text-sm">
            Owner photo — coming soon
          </div>

          <div className="prose prose-earth max-w-none space-y-6 text-earth-700 text-lg leading-relaxed">
            <h2 className="font-display text-2xl font-semibold text-earth-900">
              How it started
            </h2>
            <p>
              I took a trip out to Hill End a couple of years back — old gold
              country, west of Bathurst. Hired a detector for the weekend and had
              a blast. Found a few bits of lead, nothing flash, but I was
              hooked. When I got home I realised there wasn&apos;t really
              anywhere in Sydney where you could just rock up, rent a decent
              detector, get shown how to use it, and head off.
            </p>
            <p>
              So I started with one detector and a handshake. That turned into
              two, then three. Now I&apos;ve got a small fleet of Minelab
              machines and a steady stream of people turning up at{" "}
              {LOCATION.name} to pick them up.
            </p>

            <h2 className="font-display text-2xl font-semibold text-earth-900 pt-4">
              Who hires from me
            </h2>
            <p>
              It started with prospectors heading out west, but it&apos;s grown
              well beyond that. Families wanting something to do on the beach.
              People who&apos;ve lost a ring in the sand and need it found
              yesterday. Schools running treasure hunts. Blokes who watched one
              too many YouTube videos and want to see if detecting is actually
              fun (it is).
            </p>
            <p>
              Lately I&apos;ve been getting calls from people wanting to buy
              serious detectors — GPZ 8000s, Manticores, that sort of thing.
              They want to try before they commit to a few grand. Makes sense.
              I&apos;m working on making that easier.
            </p>

            <h2 className="font-display text-2xl font-semibold text-earth-900 pt-4">
              The location
            </h2>
            <p>
              I&apos;m the caretaker at {LOCATION.name}, right on{" "}
              {LOCATION.beach}. Not &ldquo;near&rdquo; the beach — literally 20
              paces from the sand. It&apos;s a genuine beach location on{" "}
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
                A 10&ndash;15 minute demo on the beach so you know what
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

            <div className="pt-6 border-t border-sand-200">
              <p>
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
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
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
