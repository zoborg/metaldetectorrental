import type { Metadata } from "next";
import Link from "next/link";
import Section from "@/components/shared/Section";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import Card from "@/components/ui/Card";
import { getAllGuides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Guides | Metal Detector Hire Sydney",
  description:
    "Practical guides to metal detecting in Sydney and NSW. No padding, no affiliate junk — just what we'd tell you if you called.",
};

export default function GuidesPage() {
  const guides = getAllGuides();

  return (
    <>
      <Section>
        <Breadcrumbs items={[{ label: "Guides" }]} />
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="font-display text-4xl font-bold text-earth-900 md:text-5xl">
            Guides.
          </h1>
          <p className="mt-4 text-lg text-earth-700">
            No padding, no affiliate junk. Just what we&apos;d tell you if you
            called.
          </p>
        </div>
      </Section>

      <Section bg="bg-sand-50" className="pt-0 md:pt-0">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group"
            >
              <Card className="h-full transition-shadow group-hover:shadow-md">
                <h2 className="font-display text-lg font-bold text-earth-900 group-hover:text-bush-600 transition-colors">
                  {guide.title}
                </h2>
                <p className="mt-2 text-sm text-earth-700 line-clamp-3">
                  {guide.description}
                </p>
                <p className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-earth-700/60">
                    {guide.readingTime} min read
                  </span>
                  <span className="font-semibold text-bush-600 group-hover:underline">
                    Read &rarr;
                  </span>
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
