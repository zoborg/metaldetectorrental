export const goldMonster1000 = {
  slug: "gold-monster-1000",
  name: "Minelab Gold Monster 1000",
  shortName: "Gold Monster 1000",
  tagline:
    "The one you want for Hill End. Tuned for gold, sensitive to small nuggets, dead simple to run.",
  description:
    "Purpose-built for gold prospecting and finding small jewellery like rings. Every weekend rental or longer comes with a free gold panning kit.",
  category: "PROSPECTING" as const,
  waterproof: false,
  waterproofNote: "Coil only",
  deposit: 250,
  image: "/images/detectors/placeholder-goldmonster.svg",
  priceFrom: 100,
  pricing: [
    { duration: "24 hours", price: 100 },
    { duration: "Long weekend (Thu–Tue)", price: 150 },
    { duration: "Full week", price: 250 },
    { duration: "Two weeks", price: 400 },
    { duration: "Month+", price: 500, note: "From $500 — get in touch" },
  ],
  freeKit: [
    "Gold pan",
    "Classifier sieve",
    "Scoop",
    "Pick",
    "Doug Stone goldfields map (Hill End area)",
  ],
  goodFor: [
    "Gold prospecting (goldfields, creeks)",
    "Small gold jewellery — rings, chains",
    "Land-based prospecting",
    "First-time prospectors (it really is that easy to run)",
  ],
  notFor: [
    "Wet sand or underwater (Equinox 900 instead)",
    "Large, deep relics (not what it's tuned for)",
  ],
  metaTitle:
    "Minelab Gold Monster 1000 Hire Sydney | Prospecting $100/day | Freshwater",
  metaDescription:
    "Rent the Minelab Gold Monster 1000 in Sydney. Purpose-built for gold prospecting and finding rings. $100/day, $250/week. Free gold pan. Pickup from Freshwater Surf Club.",
};
