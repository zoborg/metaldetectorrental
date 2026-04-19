import Image from "next/image";
import Button from "@/components/ui/Button";
import { LOCATION } from "@/lib/config";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center">
      <Image
        src="/images/hero/freshwater-beach.jpg"
        alt={`${LOCATION.beach} at dawn — where you'll test your detector`}
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-3xl leading-tight">
          Proper kit. Local knowledge. Right on the beach.
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-sand-100 max-w-2xl leading-relaxed">
          Minelab metal detector rentals and advice in Sydney — based at{" "}
          {LOCATION.name} on the Northern Beaches. Test any detector on the sand
          before you leave.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button href="/rent" size="lg">
            See detectors
          </Button>
          <Button href="/lost" variant="secondary" size="lg" className="border-white text-white hover:bg-white hover:text-earth-900">
            Lost something?
          </Button>
        </div>
      </div>
    </section>
  );
}
