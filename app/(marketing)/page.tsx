import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import LocationStrip from "@/components/home/LocationStrip";
import FourDoors from "@/components/home/FourDoors";
import DetectorCards from "@/components/home/DetectorCards";
import TrustStrip from "@/components/home/TrustStrip";
import SocialProof from "@/components/home/SocialProof";
import TryBeforeYouBuyBanner from "@/components/buy/TryBeforeYouBuyBanner";
import FAQSection from "@/components/home/FAQSection";

export const metadata: Metadata = {
  title:
    "Metal Detector Hire Sydney | Freshwater Surf Club",
  description:
    "Rent, recover, or explore with Minelab detectors in Sydney. Based at Freshwater Surf Club on the Northern Beaches. Test on the sand before you leave.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <LocationStrip />
      <FourDoors />
      <DetectorCards />
      <TrustStrip />
      <SocialProof />
      <TryBeforeYouBuyBanner />
      <FAQSection />
    </>
  );
}
