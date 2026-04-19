import type { Metadata } from "next";
import Section from "@/components/shared/Section";
import Container from "@/components/shared/Container";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import Card from "@/components/ui/Card";
import ContactForm from "./ContactForm";
import { LOCATION, BUSINESS } from "@/lib/config";
import { MessageCircle, Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | Metal Detector Hire Sydney | Freshwater Surf Club",
  description:
    "Get in touch about metal detector hire in Sydney. Text, call, or email. Based at Freshwater Surf Club on the Northern Beaches.",
};

const contactMethods = [
  {
    icon: MessageCircle,
    label: "Text / WhatsApp",
    value: BUSINESS.phone,
    href: `https://wa.me/${BUSINESS.phoneInternational.replace("+", "")}`,
    note: "Fastest way to reach me",
  },
  {
    icon: Phone,
    label: "Call",
    value: BUSINESS.phone,
    href: `tel:${BUSINESS.phoneInternational}`,
    note: "Happy to chat",
  },
  {
    icon: Mail,
    label: "Email",
    value: BUSINESS.email,
    href: `mailto:${BUSINESS.email}`,
    note: "For longer enquiries",
  },
];

export default function ContactPage() {
  return (
    <>
      <Section>
        <Container narrow>
          <Breadcrumbs items={[{ label: "Contact" }]} />
          <h1 className="font-display text-4xl font-bold text-earth-900 md:text-5xl mb-4">
            Get in touch
          </h1>
          <p className="text-lg text-earth-700 mb-10">
            Text is usually quickest. I&apos;m around most days and will get
            back to you as fast as I can.
          </p>
        </Container>
      </Section>

      <Section bg="bg-sand-50" className="!pt-0">
        <Container narrow>
          {/* Contact methods */}
          <div className="grid gap-4 sm:grid-cols-3 mb-12">
            {contactMethods.map((method) => (
              <Card key={method.label} className="text-center">
                <method.icon
                  className="mx-auto mb-3 text-bush-600"
                  size={28}
                />
                <h2 className="font-display font-semibold text-earth-900 mb-1">
                  {method.label}
                </h2>
                <a
                  href={method.href}
                  className="text-bush-600 hover:text-bush-700 font-medium break-all"
                >
                  {method.value}
                </a>
                <p className="text-sm text-earth-700/60 mt-1">{method.note}</p>
              </Card>
            ))}
          </div>

          {/* Contact form */}
          <Card className="mb-10">
            <h2 className="font-display text-2xl font-semibold text-earth-900 mb-6">
              Send a message
            </h2>
            <ContactForm />
          </Card>

          {/* Pickup note */}
          <div className="rounded-lg bg-sand-100 p-6 text-sm text-earth-700">
            <p className="font-semibold text-earth-900 mb-1">Pickup info</p>
            <p>
              Pickup is from {LOCATION.name} on {LOCATION.region}. Exact meeting
              spot is shared when you book. Parking on-site.
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
