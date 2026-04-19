import Link from "next/link";
import { LOCATION } from "@/lib/config";

export default function LocationStrip() {
  return (
    <div className="bg-surf-600 text-white py-3">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-2 text-sm sm:text-base">
        <p>
          Based at {LOCATION.name}, Sydney. Pickup from the club, 20 paces from
          the beach.
        </p>
        <Link
          href="/visit"
          className="font-semibold underline underline-offset-2 hover:text-sand-100 transition-colors"
        >
          How to find us &rarr;
        </Link>
      </div>
    </div>
  );
}
