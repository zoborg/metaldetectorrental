import type { MetadataRoute } from "next";
import { getAllGuides } from "@/lib/guides";

const BASE_URL = "https://metaldetectorhire.com.au";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/rent",
    "/rent/go-find-66",
    "/rent/gold-monster-1000",
    "/rent/equinox-900",
    "/lost",
    "/lost/beach-or-park",
    "/lost/surf-or-boat",
    "/lost/garden",
    "/lost/inside-a-house",
    "/experiences",
    "/experiences/kids-birthday-treasure-hunt",
    "/experiences/family-treasure-hunt",
    "/experiences/corporate",
    "/buy",
    "/buy/gpz-8000",
    "/buy/manticore",
    "/buy/try-before-you-buy",
    "/repair",
    "/visit",
    "/guides",
    "/about",
    "/contact",
    "/faq",
    "/terms",
    "/privacy",
  ];

  const guides = getAllGuides();
  const guidePages = guides.map((guide) => ({
    url: `${BASE_URL}/guides/${guide.slug}`,
    lastModified: new Date(guide.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const pages = staticPages.map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: (path === "" ? "weekly" : "monthly") as
      | "weekly"
      | "monthly",
    priority: path === "" ? 1.0 : path.split("/").length <= 2 ? 0.8 : 0.6,
  }));

  return [...pages, ...guidePages];
}
