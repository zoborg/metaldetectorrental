"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";
import { BUSINESS } from "@/lib/config";

const NAV_ITEMS = [
  { label: "Rent", href: "/rent" },
  { label: "Lost something?", href: "/lost" },
  { label: "Experiences", href: "/experiences" },
  { label: "Buy", href: "/buy" },
  { label: "Guides", href: "/guides" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-sand-200 bg-sand-50/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-earth-700 transition-colors hover:text-bush-600"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`tel:${BUSINESS.phoneInternational}`}
            className="rounded-md bg-bush-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-bush-700"
          >
            {BUSINESS.phone}
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden rounded-md p-2 text-earth-700"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="border-t border-sand-200 bg-sand-50 px-4 pb-6 pt-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-earth-700 transition-colors hover:text-bush-600"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={`tel:${BUSINESS.phoneInternational}`}
              className="mt-2 inline-flex items-center justify-center rounded-md bg-bush-600 px-4 py-3 text-base font-semibold text-white transition-colors hover:bg-bush-700"
            >
              Call {BUSINESS.phone}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
