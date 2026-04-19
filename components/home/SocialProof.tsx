import Section from "@/components/shared/Section";

const proofPoints = [
  { highlight: "Northern Beaches", text: "locals since 2020" },
  { highlight: "3 Minelab detectors,", text: "maintained weekly" },
  { highlight: "Same-day pickup", text: "for urgent searches" },
];

export default function SocialProof() {
  return (
    <Section bg="bg-sand-100">
      <div className="grid gap-6 text-center sm:grid-cols-3">
        {proofPoints.map((point) => (
          <div key={point.highlight}>
            <p className="text-earth-900">
              <span className="font-display font-bold text-gold-500">
                {point.highlight}
              </span>{" "}
              {point.text}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}
