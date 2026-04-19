import type { Metadata } from "next";
import Section from "@/components/shared/Section";
import Container from "@/components/shared/Container";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { BUSINESS, LOCATION } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms & Conditions | Metal Detector Hire Sydney",
  description:
    "Terms and conditions for metal detector hire from Metal Detector Hire, based at Freshwater Surf Club, Sydney.",
};

export default function TermsPage() {
  return (
    <Section>
      <Container narrow>
        <Breadcrumbs items={[{ label: "Terms" }]} />
        <h1 className="font-display text-4xl font-bold text-earth-900 md:text-5xl mb-6">
          Terms &amp; conditions
        </h1>

        {/* Lawyer review banner */}
        <div className="mb-10 rounded-lg border border-gold-500/40 bg-gold-500/10 p-5 text-sm text-earth-700">
          <p className="font-semibold text-earth-900 mb-1">Heads up</p>
          <p>
            These terms are a template and haven&apos;t been reviewed by a
            lawyer yet. We&apos;ll update them before accepting bookings through
            the site.
          </p>
        </div>

        <div className="prose prose-earth max-w-none text-earth-700 space-y-8">
          <p>
            These terms and conditions (&ldquo;Terms&rdquo;) apply to all
            equipment rental agreements between {BUSINESS.name} (&ldquo;we&rdquo;,
            &ldquo;us&rdquo;, &ldquo;our&rdquo;) and the customer
            (&ldquo;you&rdquo;, &ldquo;your&rdquo;). By collecting rental
            equipment you agree to these Terms.
          </p>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              1. Rental agreement
            </h2>
            <p>
              A rental agreement is formed when you collect the equipment from
              our premises at {LOCATION.name}. The rental period begins at the
              time of collection and ends when the equipment is returned to the
              same location. We reserve the right to refuse a rental at our
              discretion.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              2. Pickup and return
            </h2>
            <p>
              All pickups and returns are in person at {LOCATION.name},{" "}
              {LOCATION.region}. We do not ship, courier, or post equipment.
              Equipment must be returned by the agreed date and time. Late
              returns may incur additional daily charges at the standard rental
              rate.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              3. Identification
            </h2>
            <p>
              You must provide a valid photo ID (driver&apos;s licence or
              passport) at the time of pickup. A photo on your phone is
              acceptable. Your ID details are stored securely and used only for
              the purposes of the rental agreement.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              4. Deposit
            </h2>
            <p>
              A refundable security deposit is collected at pickup. The deposit
              amount depends on the equipment hired: $100 for the Minelab
              Go-Find 66, and $250 for the Minelab Gold Monster 1000 or Minelab
              Equinox 900. Payment is accepted by cash or bank transfer.
            </p>
            <p>
              The deposit is refunded in full upon return of the equipment in
              good condition. If equipment is returned damaged, lost, or
              incomplete, part or all of the deposit may be retained to cover
              repair or replacement costs.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              5. Care of equipment
            </h2>
            <p>
              You are responsible for the equipment from the time of collection
              until it is returned. Normal wear and tear from standard use is
              expected and accepted. You must not attempt to repair, modify, or
              disassemble the equipment. You must not sublet, lend, or allow
              anyone else to use the equipment without our prior consent.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              6. Damage and loss
            </h2>
            <p>
              If the equipment is damaged beyond normal wear and tear, lost, or
              stolen during the rental period, you are liable for the cost of
              repair or replacement. We will discuss costs with you before
              retaining any deposit. In cases of significant damage or loss, you
              may be liable for costs exceeding the deposit amount.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              7. Cancellation
            </h2>
            <p>
              You may cancel a booking at any time before pickup at no charge.
              We reserve the right to cancel a booking at any time, in which
              case any deposit already paid will be refunded in full.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              8. Liability
            </h2>
            <p>
              We provide a brief demonstration of the equipment at pickup. It is
              your responsibility to operate the equipment safely and in
              accordance with any instructions provided. We are not liable for
              any injury, loss, or damage arising from the use of the equipment,
              except to the extent required by Australian Consumer Law.
            </p>
            <p>
              We do not guarantee that you will find anything of value while
              using the equipment. Metal detecting results depend on location,
              conditions, technique, and luck.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              9. Insurance
            </h2>
            <p>
              The equipment is not covered by insurance during the rental
              period. We recommend taking reasonable care and not leaving
              equipment unattended. If you require insurance coverage, it is
              your responsibility to arrange it.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              10. Governing law
            </h2>
            <p>
              These Terms are governed by the laws of New South Wales,
              Australia. Any disputes will be subject to the jurisdiction of the
              courts of New South Wales.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              11. Contact
            </h2>
            <p>
              If you have any questions about these Terms, contact us at{" "}
              <a
                href={`mailto:${BUSINESS.email}`}
                className="text-bush-600 hover:text-bush-700"
              >
                {BUSINESS.email}
              </a>{" "}
              or call{" "}
              <a
                href={`tel:${BUSINESS.phoneInternational}`}
                className="text-bush-600 hover:text-bush-700"
              >
                {BUSINESS.phone}
              </a>
              .
            </p>
          </section>
        </div>
      </Container>
    </Section>
  );
}
