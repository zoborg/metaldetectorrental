import Link from "next/link";
import Logo from "./Logo";
import { LOCATION, BUSINESS } from "@/lib/config";

const FOOTER_LINKS = {
  Rent: [
    { label: "All detectors", href: "/rent" },
    { label: "Go-Find 66", href: "/rent/go-find-66" },
    { label: "Gold Monster 1000", href: "/rent/gold-monster-1000" },
    { label: "Equinox 900", href: "/rent/equinox-900" },
  ],
  "Lost something?": [
    { label: "Start here", href: "/lost" },
    { label: "Beach or park", href: "/lost/beach-or-park" },
    { label: "Surf or boat", href: "/lost/surf-or-boat" },
    { label: "Garden", href: "/lost/garden" },
    { label: "Inside a house", href: "/lost/inside-a-house" },
  ],
  Experiences: [
    { label: "All experiences", href: "/experiences" },
    { label: "Kids' birthday", href: "/experiences/kids-birthday-treasure-hunt" },
    { label: "Family hunt", href: "/experiences/family-treasure-hunt" },
    { label: "Corporate", href: "/experiences/corporate" },
  ],
  "Buy & More": [
    { label: "Buy a detector", href: "/buy" },
    { label: "Try before you buy", href: "/buy/try-before-you-buy" },
    { label: "Repair", href: "/repair" },
    { label: "Visit us", href: "/visit" },
    { label: "Guides", href: "/guides" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
    { label: "Terms", href: "/terms" },
    { label: "Privacy", href: "/privacy" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-sand-200 bg-earth-900 text-sand-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* CTA strip */}
        <div className="mb-12 rounded-lg bg-earth-700/50 p-6 text-center md:p-8">
          <p className="font-display text-xl font-semibold text-sand-50">
            Not sure what you need?
          </p>
          <p className="mt-2 text-sand-200">
            Text{" "}
            <a
              href={`tel:${BUSINESS.phoneInternational}`}
              className="font-semibold text-gold-500 hover:text-gold-600"
            >
              {BUSINESS.phone}
            </a>{" "}
            or{" "}
            <Link
              href="/contact"
              className="font-semibold text-gold-500 hover:text-gold-600"
            >
              send a message
            </Link>{" "}
            — happy to help before you book.
          </p>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-sand-200">
                {heading}
              </h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-sand-200/70 transition-colors hover:text-gold-500"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-earth-700/50 pt-8 md:flex-row">
          <Logo variant="light" />
          <p className="text-sm text-sand-200/50">
            Based at {LOCATION.fullDescription},{" "}
            {LOCATION.region}.
          </p>
          <p className="text-sm text-sand-200/50">
            &copy; {new Date().getFullYear()} {BUSINESS.name}. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
