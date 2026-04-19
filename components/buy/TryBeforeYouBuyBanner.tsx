import Section from "@/components/shared/Section";
import Button from "@/components/ui/Button";

export default function TryBeforeYouBuyBanner() {
  return (
    <Section bg="bg-surf-600">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
          Thinking about buying a detector?
        </h2>
        <p className="mt-6 text-lg text-white/90 leading-relaxed">
          Rent the closest model we have for a week. Take it to the goldfields
          or the beach. If you decide to buy one within 30 days, your rental fee
          comes off the price. It&apos;s the only way in Sydney to try real
          gear, properly, before you commit.
        </p>
        <div className="mt-8">
          <Button
            href="/buy/try-before-you-buy"
            variant="secondary"
            size="lg"
            className="border-white text-white hover:bg-white hover:text-surf-700"
          >
            Learn more &rarr;
          </Button>
        </div>
      </div>
    </Section>
  );
}
