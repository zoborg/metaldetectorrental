import { goFind66 } from "@/content/detectors/go-find-66";
import { goldMonster1000 } from "@/content/detectors/gold-monster-1000";
import { equinox900 } from "@/content/detectors/equinox-900";

export const detectors = [goFind66, goldMonster1000, equinox900];

export type Detector = (typeof detectors)[number];

export function getDetectorBySlug(slug: string): Detector | undefined {
  return detectors.find((d) => d.slug === slug);
}
