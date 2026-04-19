"use client";

import { useState } from "react";
import Section from "@/components/shared/Section";
import Container from "@/components/shared/Container";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import SchemaFAQ from "@/components/shared/SchemaFAQ";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Where do I pick up and return?",
    answer:
      "Freshwater Surf Club, right on Freshwater Beach. In-person only — I don't ship or courier detectors. You come to me, we do a quick demo, and you head off. Same deal on return: bring it back to the club.",
  },
  {
    question: "Where exactly is Freshwater Surf Club?",
    answer:
      "It's on Freshwater Beach, between Manly and Curl Curl on Sydney's Northern Beaches. There's parking on-site. I'll share the exact meeting spot when you book so you're not wandering around looking for me.",
  },
  {
    question: "What deposit do you take, and how do I pay it?",
    answer:
      "It's $100 for the Go-Find 66 and $250 for the Gold Monster 1000 or Equinox 900. Cash or bank transfer at pickup. You get it back in full when you return the detector in good nick.",
  },
  {
    question: "Why do you need a copy of my driver's licence?",
    answer:
      "Standard practice for renting out gear worth a few grand. A photo on your phone is fine — I don't need the physical card. It's kept confidential and only used if something goes sideways.",
  },
  {
    question: "What happens if I damage the detector?",
    answer:
      "Normal wear and tear is expected — these things are built to get dirty. If something genuinely breaks, we'll have a chat about it and sort it out case by case. I'm reasonable. Just don't drop it off a cliff.",
  },
  {
    question: "What happens if it rains?",
    answer:
      "Rain doesn't stop detecting — plenty of people head out in drizzle. The Go-Find 66 and Gold Monster 1000 aren't fully waterproof (the control box needs to stay dry), but light rain is fine. The Equinox 900 is fully waterproof, so go nuts.",
  },
  {
    question: "Can I extend a rental once it's started?",
    answer:
      "Usually, yeah. Just text or call me and I'll sort it out. The only time it's tricky is if someone else has already booked it for right after you, but that doesn't happen often.",
  },
  {
    question: "Do I need a fossicking licence for prospecting in NSW?",
    answer:
      "If you're heading to a goldfield, yes. It's $15 from NSW Resources and Regulator — takes about five minutes online. I'll remind you when you book so you don't rock up to Hill End without one.",
  },
  {
    question: "Do I need any experience?",
    answer:
      "Not at all. I'll walk you down to the beach and do a 10–15 minute demo. You'll be finding coins and bottle caps within minutes. It's genuinely not hard to pick up — the skill is in knowing where to look, and I'll give you pointers on that too.",
  },
  {
    question: "What's the difference between the three detectors?",
    answer:
      "Go-Find 66 is your entry-level — great for beaches and parks, $50 a day. Gold Monster 1000 is purpose-built for gold prospecting, $100 a day. Equinox 900 is the all-rounder and fully waterproof, also $100 a day. Check out the rent page for the full rundown.",
  },
  {
    question: "Can you post one?",
    answer:
      "No, sorry. In-person pickup only from Freshwater Surf Club. Part of the deal is the demo — I want to make sure you know how to use it before you leave. It makes a big difference.",
  },
  {
    question: "Can you recommend where to go detecting?",
    answer:
      "Absolutely. I've put together some guides on the site. Short answer: Freshwater Beach is great for practice, Hill End is the go for gold, and your local beach is always worth a swing. I'll chat through options when you pick up.",
  },
  {
    question: "Can I rent headphones, a pinpointer, or other accessories?",
    answer:
      "Not yet — it's on the list. Decent headphones make a real difference though, especially on a windy beach. I'd recommend bringing your own over-ear pair. Earbuds tend to fall out when you're swinging.",
  },
  {
    question: "What if I can't find anything?",
    answer:
      "Totally normal on your first go, don't stress. The most common mistake is sweeping too fast. Slow right down, overlap your sweeps, and try a different spot. The beach after a big swell is usually productive. Give me a text if you're stuck — happy to troubleshoot.",
  },
  {
    question: "What's the cancellation policy?",
    answer:
      "Cancel anytime before pickup. No fee, no drama. If your plans change, just let me know and we'll reschedule or call it off. I'm not going to charge you for something you didn't use.",
  },
  {
    question: "Do you sell detectors?",
    answer:
      "Not yet directly, but I'm working on becoming an authorised Minelab reseller. In the meantime, I can give you advice, let you try a detector for a week, and if you buy within 30 days the rental comes off the price. Check out the buy page for details.",
  },
  {
    question: "Can you repair my detector?",
    answer:
      "I can triage it and give you an honest assessment of what's likely wrong. Some things are quick fixes, others need to go back to Minelab. Either way I'll point you in the right direction. See the repair page for more info.",
  },
  {
    question: "What's the try-before-you-buy programme?",
    answer:
      "Rent a detector for a week, take it out, put it through its paces. If you decide to buy the same model (or upgrade) within 30 days, the rental fee comes off the purchase price. It's a no-brainer if you're on the fence. Details on the buy page.",
  },
];

function FAQItem({
  question,
  answer,
  isOpen,
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-sand-200">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-display font-semibold text-earth-900 text-lg">
          {question}
        </span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-earth-700/50 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${
          isOpen ? "max-h-96 pb-5" : "max-h-0"
        }`}
      >
        <p className="text-earth-700 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <SchemaFAQ items={faqs} />

      <Section>
        <Container narrow>
          <Breadcrumbs items={[{ label: "FAQ" }]} />
          <h1 className="font-display text-4xl font-bold text-earth-900 md:text-5xl mb-4">
            FAQ
          </h1>
          <p className="text-lg text-earth-700 mb-10">
            The stuff people actually ask. If your question isn&apos;t here,{" "}
            <a
              href="/contact"
              className="text-bush-600 hover:text-bush-700 underline"
            >
              get in touch
            </a>
            .
          </p>

          <div className="border-t border-sand-200">
            {faqs.map((faq, i) => (
              <FAQItem
                key={i}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === i}
                onToggle={() =>
                  setOpenIndex(openIndex === i ? null : i)
                }
              />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
