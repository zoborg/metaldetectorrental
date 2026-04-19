import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/shared/Section";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import DetectorPage from "@/components/rental/DetectorPage";
import TryBeforeYouBuyBanner from "@/components/buy/TryBeforeYouBuyBanner";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { equinox900 } from "@/content/detectors/equinox-900";
import { BUSINESS } from "@/lib/config";

export const metadata: Metadata = {
  title: equinox900.metaTitle,
  description: equinox900.metaDescription,
};

export default function Equinox900Page() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Rent", href: "/rent" },
            { label: "Equinox 900" },
          ]}
        />
      </div>

      <DetectorPage detector={equinox900}>
        {/* Lost item recovery note */}
        <Section>
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-earth-900">
              A note on lost item recovery
            </h2>
            <Card bg="bg-gold-500/10" className="mt-6 border-gold-500/30">
              <p className="text-lg text-earth-700 leading-relaxed">
                <strong>Lost a ring in the surf or off a boat?</strong> Time
                matters. The longer you wait, the further it moves. Call us on{" "}
                <a
                  href={`tel:${BUSINESS.phoneInternational}`}
                  className="font-semibold text-bush-600 underline hover:text-bush-700"
                >
                  {BUSINESS.phone}
                </a>{" "}
                — we can often get you a detector the same day.
              </p>
            </Card>
            <p className="mt-6 text-earth-700 leading-relaxed">
              The Equinox 900 is the only detector we rent that actually works
              underwater. Rated IP68 to 5m — you can take it into the surf, wade
              through a creek, or search a river bed. The other two detectors
              aren&apos;t waterproof, so if you&apos;re going in the water, this
              is the one.
            </p>
          </div>
        </Section>
      </DetectorPage>

      {/* Helpful reading */}
      <Section>
        <div className="mx-auto max-w-3xl rounded-lg border border-sand-200 bg-sand-50 p-6">
          <h3 className="font-display text-lg font-semibold text-earth-900">
            Helpful reading
          </h3>
          <ul className="mt-3 space-y-2 text-bush-600">
            <li>
              <Link href="/guides/best-beaches-metal-detecting-sydney" className="underline hover:text-bush-700">
                Best beaches for detecting in Sydney
              </Link>
            </li>
            <li>
              <Link href="/guides/how-to-find-a-lost-ring-on-the-beach" className="underline hover:text-bush-700">
                How to find a lost ring on the beach
              </Link>
            </li>
            <li>
              <Link href="/guides/gold-monster-vs-equinox" className="underline hover:text-bush-700">
                Gold Monster 1000 vs Equinox 900
              </Link>
            </li>
          </ul>
        </div>
      </Section>

      <TryBeforeYouBuyBanner />
    </>
  );
}
