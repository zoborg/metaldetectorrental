import type { Metadata } from "next";
import Section from "@/components/shared/Section";
import Container from "@/components/shared/Container";
import Breadcrumbs from "@/components/shared/Breadcrumbs";
import { BUSINESS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy | Metal Detector Hire Sydney",
  description:
    "Privacy policy for Metal Detector Hire. How we collect, use, and protect your personal information.",
};

export default function PrivacyPage() {
  return (
    <Section>
      <Container narrow>
        <Breadcrumbs items={[{ label: "Privacy" }]} />
        <h1 className="font-display text-4xl font-bold text-earth-900 md:text-5xl mb-6">
          Privacy policy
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
            {BUSINESS.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
            &ldquo;our&rdquo;) is committed to protecting your privacy. This
            policy explains what personal information we collect, how we use it,
            and your rights.
          </p>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              1. What we collect
            </h2>
            <p>We may collect the following personal information:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Contact details:</strong> name, email address, and phone
                number — submitted through forms on this site or provided in
                person.
              </li>
              <li>
                <strong>Identification:</strong> a copy of your driver&apos;s
                licence or photo ID, provided at equipment pickup for rental
                security purposes.
              </li>
              <li>
                <strong>Enquiry details:</strong> any information you include in
                messages sent through the contact form or by email.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              2. How we use it
            </h2>
            <p>We use your personal information to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Respond to your enquiries and booking requests</li>
              <li>Manage equipment rentals and deposits</li>
              <li>
                Contact you about your rental (e.g. pickup times, extensions,
                returns)
              </li>
              <li>
                Improve our service based on aggregate, non-identifying usage
                patterns
              </li>
            </ul>
            <p>
              We will never use your information for purposes unrelated to our
              services without your consent.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              3. Sharing your information
            </h2>
            <p>
              We do not sell, rent, or trade your personal information to third
              parties. We may share information only in the following
              circumstances:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Where required by law or a valid legal process</li>
              <li>
                With service providers who help us operate the website (e.g.
                hosting, email delivery), subject to appropriate data handling
                agreements
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              4. Data storage and security
            </h2>
            <p>
              Your information is stored securely using industry-standard
              measures. We retain personal information only for as long as
              necessary to fulfil the purposes outlined in this policy or as
              required by law. ID copies collected at pickup are stored securely
              and deleted after the rental period is complete.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              5. Cookies and analytics
            </h2>
            <p>
              This site may use cookies for analytics purposes only — to
              understand how visitors use the site and to improve the experience.
              We do not use cookies for advertising or tracking across other
              websites. You can disable cookies in your browser settings at any
              time.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              6. Your rights
            </h2>
            <p>You have the right to:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Request access to the personal information we hold about you
              </li>
              <li>
                Request correction of any inaccurate or incomplete information
              </li>
              <li>
                Request deletion of your personal information, subject to any
                legal obligations we may have to retain it
              </li>
              <li>Withdraw consent for any optional communications</li>
            </ul>
            <p>
              To exercise any of these rights, contact us using the details
              below.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              7. Changes to this policy
            </h2>
            <p>
              We may update this policy from time to time. Any changes will be
              posted on this page. We encourage you to review this policy
              periodically.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-earth-900">
              8. Contact
            </h2>
            <p>
              If you have any questions about this privacy policy or how we
              handle your information, contact us at{" "}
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
