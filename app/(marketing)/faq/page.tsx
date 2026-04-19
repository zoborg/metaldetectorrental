import type { Metadata } from "next";
import SchemaFAQ from "@/components/shared/SchemaFAQ";
import FAQContent from "./FAQContent";
import { faqs } from "./faq-data";

export const metadata: Metadata = {
  title: "FAQ | Metal Detector Hire Sydney | Freshwater Surf Club",
  description:
    "Common questions about renting, buying and treasure-hunting with metal detectors in Sydney. Based at Freshwater Surf Club.",
};

export default function FAQPage() {
  return (
    <>
      <SchemaFAQ items={faqs} />
      <FAQContent />
    </>
  );
}
