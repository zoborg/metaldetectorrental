import { MapPin, CheckCircle, Shield, MessageCircle } from "lucide-react";
import Section from "@/components/shared/Section";
import { LOCATION } from "@/lib/config";

const trustPoints = [
  {
    Icon: MapPin,
    title: `${LOCATION.name} location`,
    copy: "Pickup from the club, steps from the sand. Not a courier.",
  },
  {
    Icon: CheckCircle,
    title: "Test it before you leave",
    copy: "We'll demo the detector on the beach with you. Takes 10 minutes.",
  },
  {
    Icon: Shield,
    title: "Minelab gear only",
    copy: "Not cheap imports. The detectors that actually find things.",
  },
  {
    Icon: MessageCircle,
    title: "Straight answers",
    copy: "If a rental won't work for you, we'll tell you before you pay.",
  },
];

export default function TrustStrip() {
  return (
    <Section bg="bg-sand-100">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {trustPoints.map((point) => (
          <div key={point.title} className="flex flex-col items-start">
            <point.Icon className="h-8 w-8 text-bush-600 mb-3" />
            <h3 className="font-display text-lg font-semibold text-earth-900">
              {point.title}
            </h3>
            <p className="mt-1 text-earth-700 leading-relaxed">{point.copy}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
