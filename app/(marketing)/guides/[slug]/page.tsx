import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import Section from "@/components/shared/Section";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { getAllGuides, getGuideBySlug } from "@/lib/guides";
import { BUSINESS } from "@/lib/config";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const guides = getAllGuides();
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return {
    title: `${guide.title} | Metal Detector Hire Sydney`,
    description: guide.description,
  };
}

const mdxComponents = {
  h2: (props: React.ComponentProps<"h2">) => (
    <h2
      className="mt-10 mb-4 font-display text-2xl font-bold text-earth-900"
      {...props}
    />
  ),
  h3: (props: React.ComponentProps<"h3">) => (
    <h3
      className="mt-8 mb-3 font-display text-xl font-bold text-earth-900"
      {...props}
    />
  ),
  p: (props: React.ComponentProps<"p">) => (
    <p className="mb-4 leading-relaxed text-earth-700" {...props} />
  ),
  ul: (props: React.ComponentProps<"ul">) => (
    <ul className="mb-4 ml-6 list-disc space-y-1 text-earth-700" {...props} />
  ),
  ol: (props: React.ComponentProps<"ol">) => (
    <ol
      className="mb-4 ml-6 list-decimal space-y-1 text-earth-700"
      {...props}
    />
  ),
  li: (props: React.ComponentProps<"li">) => (
    <li className="leading-relaxed" {...props} />
  ),
  a: (props: React.ComponentProps<"a">) => (
    <a
      className="font-semibold text-bush-600 underline hover:text-bush-700"
      {...props}
    />
  ),
  strong: (props: React.ComponentProps<"strong">) => (
    <strong className="font-semibold text-earth-900" {...props} />
  ),
  blockquote: (props: React.ComponentProps<"blockquote">) => (
    <blockquote
      className="mb-4 border-l-4 border-bush-600 pl-4 italic text-earth-700/80"
      {...props}
    />
  ),
  hr: () => <hr className="my-8 border-sand-200" />,
  table: (props: React.ComponentProps<"table">) => (
    <div className="mb-4 overflow-x-auto">
      <table className="w-full text-sm text-earth-700" {...props} />
    </div>
  ),
  th: (props: React.ComponentProps<"th">) => (
    <th
      className="border-b border-sand-200 px-4 py-2 text-left font-semibold text-earth-900"
      {...props}
    />
  ),
  td: (props: React.ComponentProps<"td">) => (
    <td className="border-b border-sand-100 px-4 py-2" {...props} />
  ),
};

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) notFound();

  const allGuides = getAllGuides();
  const relatedGuides = allGuides
    .filter((g) => g.slug !== slug)
    .slice(0, 2);

  const formattedDate = new Date(guide.date).toLocaleDateString("en-AU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // Safe: JSON-LD schema uses only hardcoded guide data from MDX frontmatter
  // files committed to the repository. No user input is included.
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.date,
    author: {
      "@type": "Organization",
      name: BUSINESS.name,
      url: BUSINESS.url,
    },
    publisher: {
      "@type": "Organization",
      name: BUSINESS.name,
      url: BUSINESS.url,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <Section>
        <Breadcrumbs
          items={[
            { label: "Guides", href: "/guides" },
            { label: guide.title },
          ]}
        />

        <article className="mx-auto max-w-3xl">
          <header className="mb-10">
            <h1 className="font-display text-3xl font-bold text-earth-900 md:text-4xl">
              {guide.title}
            </h1>
            <p className="mt-3 flex items-center gap-3 text-sm text-earth-700/60">
              <time dateTime={guide.date}>{formattedDate}</time>
              <span>&middot;</span>
              <span>{guide.readingTime} min read</span>
            </p>
          </header>

          <div>
            <MDXRemote source={guide.content} components={mdxComponents} />
          </div>
        </article>
      </Section>

      {/* Related guides */}
      {relatedGuides.length > 0 && (
        <Section bg="bg-sand-50">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-2xl font-bold text-earth-900">
              Keep reading
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {relatedGuides.map((related) => (
                <Link
                  key={related.slug}
                  href={`/guides/${related.slug}`}
                  className="group"
                >
                  <Card className="h-full transition-shadow group-hover:shadow-md">
                    <h3 className="font-display text-lg font-bold text-earth-900 group-hover:text-bush-600 transition-colors">
                      {related.title}
                    </h3>
                    <p className="mt-2 text-sm text-earth-700 line-clamp-2">
                      {related.description}
                    </p>
                    <p className="mt-3 text-sm font-semibold text-bush-600 group-hover:underline">
                      Read &rarr;
                    </p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </Section>
      )}
    </>
  );
}
