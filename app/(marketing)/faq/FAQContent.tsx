"use client";

import { useState } from "react";
import Section from "@/components/shared/Section";
import Container from "@/components/shared/Container";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { ChevronDown } from "lucide-react";
import { faqs } from "./faq-data";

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

export default function FAQContent() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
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
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
