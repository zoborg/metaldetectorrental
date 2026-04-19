import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/shared/Section";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import DetectorPage from "@/components/rental/DetectorPage";
import TryBeforeYouBuyBanner from "@/components/buy/TryBeforeYouBuyBanner";
import { goFind66 } from "@/content/detectors/go-find-66";

export const metadata: Metadata = {
  title: goFind66.metaTitle,
  description: goFind66.metaDescription,
};

export default function GoFind66Page() {
  return (
    <>
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[
            { label: "Rent", href: "/rent" },
            { label: "Go-Find 66" },
          ]}
        />
      </div>

      <DetectorPage detector={goFind66}>
        {/* How it works */}
        <Section>
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-bold text-earth-900">
              How it works
            </h2>
            <p className="mt-4 text-lg text-earth-700 leading-relaxed">
              Switch it on. Sweep it slowly over the ground, about 3cm off the
              surface. When it beeps, dig a small plug and check. The Go-Find 66
              tells you roughly what it&apos;s found — coin, small item, or
              probable junk — so you&apos;re not digging up every rusty nail.
            </p>
            <p className="mt-4 text-lg text-earth-700 leading-relaxed">
              We&apos;ll show you the full 10-minute demo on the beach when you
              pick it up.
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
          </ul>
        </div>
      </Section>

      <TryBeforeYouBuyBanner />
    </>
  );
}
