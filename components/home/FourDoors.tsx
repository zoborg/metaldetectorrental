import { Search, AlertCircle, Gift, ShoppingBag } from "lucide-react";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Section from "@/components/shared/Section";
import { LOCATION } from "@/lib/config";

const doors = [
  {
    title: "Rent",
    Icon: Search,
    bg: "bg-sand-100",
    copy: "Minelab detectors from $50/day. A weekend in the goldfields. A day at the beach. A serious underwater hunt. Pick the right one, grab it from the surf club, and get on with it.",
    cta: "See detectors & prices",
    href: "/rent",
  },
  {
    title: "Lost",
    Icon: AlertCircle,
    bg: "bg-alert-600/5",
    copy: "Ring in the surf. Keys in the sand. Rent the right detector, and you've got a genuine shot at finding it yourself. We'll tell you honestly what's worth searching for.",
    cta: "Rent a detector to search",
    href: "/lost",
  },
  {
    title: "Experiences",
    Icon: Gift,
    bg: "bg-gold-500/10",
    copy: `Kids' birthday treasure hunts on ${LOCATION.beach}. Family hunts. Corporate team-building. We bring the kit, the coins, and the map.`,
    cta: "See experiences",
    href: "/experiences",
  },
  {
    title: "Buy",
    Icon: ShoppingBag,
    bg: "bg-surf-600/8",
    copy: "Thinking about a serious detector? Sydney has no proper Minelab specialist — so we're filling the gap. Try before you buy, and we'll credit the rental against the price.",
    cta: "Get honest advice",
    href: "/buy",
  },
] as const;

export default function FourDoors() {
  return (
    <Section id="what-brings-you">
      <h2 className="font-display text-3xl sm:text-4xl font-bold text-earth-900 text-center">
        What brings you here?
      </h2>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {doors.map((door) => (
          <Card key={door.title} bg={door.bg} className="flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <door.Icon className="h-6 w-6 text-earth-700 shrink-0" />
              <h3 className="font-display text-xl font-semibold text-earth-900">
                {door.title}
              </h3>
            </div>
            <p className="text-earth-700 leading-relaxed flex-1">{door.copy}</p>
            <Link
              href={door.href}
              className="mt-4 inline-flex items-center text-bush-600 font-semibold hover:text-bush-700 transition-colors"
            >
              {door.cta} &rarr;
            </Link>
          </Card>
        ))}
      </div>
    </Section>
  );
}
