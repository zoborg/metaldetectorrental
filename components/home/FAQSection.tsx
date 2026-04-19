"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import Section from "@/components/shared/Section";
import { LOCATION } from "@/lib/config";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "Where do I pick up the detector?",
    answer: `From us at ${LOCATION.name}, right on ${LOCATION.beach}. We'll meet you at the club, hand over the gear, and show you how it works. If you're driving, there's street parking on the esplanade and a car park behind the club.`,
  },
  {
    question: "Do I need to pay a deposit?",
    answer:
      "Yes — it depends on the detector. The Go-Find 66 is $100, and the Equinox 900 and Gold Monster 1000 are $250 each. We take it on a card and release it when the gear comes back in one piece. No dramas.",
  },
  {
    question: "Do I need a driver's licence or ID?",
    answer:
      "We'll need to sight some photo ID — driver's licence, passport, whatever you've got. It's just so we know who's got the gear. We don't keep copies.",
  },
  {
    question: "What if it rains?",
    answer:
      "Rain doesn't bother the Equinox 900 — it's waterproof to 5 metres. The Go-Find 66 and Gold Monster 1000 aren't waterproof, but a bit of drizzle won't hurt them. Just don't submerge them. If the weather's genuinely terrible, get in touch and we'll sort something out.",
  },
  {
    question: "Can I extend my rental?",
    answer:
      "Usually, yes. Just text or call us before your return time. We'll check availability and extend it on the spot. You only pay the difference — we won't charge you a whole new booking.",
  },
];

function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-sand-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left cursor-pointer"
        aria-expanded={open}
      >
        <span className="font-display text-lg font-semibold text-earth-900 pr-4">
          {question}
        </span>
        <ChevronDown
          className={cn(
            "h-5 w-5 text-earth-700 shrink-0 transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-200",
          open ? "max-h-96 pb-5" : "max-h-0"
        )}
      >
        <p className="text-earth-700 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export default function FAQSection() {
  return (
    <Section>
      <div className="max-w-3xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-earth-900 text-center">
          Common questions
        </h2>

        <div className="mt-10">
          {faqs.map((faq) => (
            <FAQItem
              key={faq.question}
              question={faq.question}
              answer={faq.answer}
            />
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="/faq"
            className="text-bush-600 font-semibold hover:text-bush-700 transition-colors"
          >
            See all FAQs &rarr;
          </Link>
        </div>
      </div>
    </Section>
  );
}
