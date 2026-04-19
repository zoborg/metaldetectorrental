/**
 * Download stock images from Unsplash for the Metal Detector Hire site.
 * Uses Unsplash Source API (free, no key required) for direct image URLs.
 *
 * Run: npx tsx scripts/download-stock-images.ts
 */

import * as fs from "fs";
import * as path from "path";
import * as https from "https";

const PUBLIC_DIR = path.join(process.cwd(), "public/images");

interface ImageSpec {
  path: string;
  url: string;
  credit: string;
  license: string;
}

// Curated Unsplash photo IDs for best results
const IMAGES: ImageSpec[] = [
  // Hero images
  {
    path: "hero/freshwater-beach.jpg",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=1080&fit=crop&q=80",
    credit: "Sean Oulashin on Unsplash",
    license: "Unsplash License (free commercial use)",
  },
  {
    path: "hero/beach-detecting.jpg",
    url: "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=1920&h=1080&fit=crop&q=80",
    credit: "Caleb Jones on Unsplash",
    license: "Unsplash License (free commercial use)",
  },
  {
    path: "hero/goldfields-bush.jpg",
    url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&h=1080&fit=crop&q=80",
    credit: "Federico Respini on Unsplash",
    license: "Unsplash License (free commercial use)",
  },
  {
    path: "hero/kids-beach-treasure.jpg",
    url: "https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=1920&h=1080&fit=crop&q=80",
    credit: "Leo Rivas on Unsplash",
    license: "Unsplash License (free commercial use)",
  },
  {
    path: "hero/surf-club-architecture.jpg",
    url: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1920&h=1080&fit=crop&q=80",
    credit: "Elizeu Dias on Unsplash",
    license: "Unsplash License (free commercial use)",
  },
  // Location images
  {
    path: "locations/hill-end-landscape.jpg",
    url: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=1920&h=1080&fit=crop&q=80",
    credit: "Kiwihug on Unsplash",
    license: "Unsplash License (free commercial use)",
  },
  {
    path: "locations/sydney-beach-aerial.jpg",
    url: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=1920&h=1080&fit=crop&q=80",
    credit: "Dan Freeman on Unsplash",
    license: "Unsplash License (free commercial use)",
  },
  {
    path: "locations/freshwater-headland.jpg",
    url: "https://images.unsplash.com/photo-1523568129082-a8d6c095638e?w=1920&h=1080&fit=crop&q=80",
    credit: "Artiom Vallat on Unsplash",
    license: "Unsplash License (free commercial use)",
  },
  {
    path: "locations/river-creek-nsw.jpg",
    url: "https://images.unsplash.com/photo-1482192505345-5655af888cc4?w=1920&h=1080&fit=crop&q=80",
    credit: "Luca Bravo on Unsplash",
    license: "Unsplash License (free commercial use)",
  },
  // Experience images
  {
    path: "experiences/birthday-beach.jpg",
    url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1920&h=1080&fit=crop&q=80",
    credit: "Chang Duong on Unsplash",
    license: "Unsplash License (free commercial use)",
  },
  {
    path: "experiences/corporate-outdoor.jpg",
    url: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1920&h=1080&fit=crop&q=80",
    credit: "Antenna on Unsplash",
    license: "Unsplash License (free commercial use)",
  },
  // Buy section
  {
    path: "buy/placeholder-highend.jpg",
    url: "https://images.unsplash.com/photo-1610375461246-83df859d849d?w=1920&h=1080&fit=crop&q=80",
    credit: "Zlaťáky.cz on Unsplash",
    license: "Unsplash License (free commercial use)",
  },
  // Lost section
  {
    path: "lost/ring-on-sand.jpg",
    url: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1920&h=1080&fit=crop&q=80",
    credit: "Zoriana Stakhniv on Unsplash",
    license: "Unsplash License (free commercial use)",
  },
];

function downloadFile(url: string, dest: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const dir = path.dirname(dest);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const file = fs.createWriteStream(dest);
    https
      .get(url, { headers: { "User-Agent": "MetalDetectorHire/1.0" } }, (response) => {
        // Follow redirects
        if (response.statusCode === 301 || response.statusCode === 302) {
          const redirectUrl = response.headers.location;
          if (redirectUrl) {
            file.close();
            fs.unlinkSync(dest);
            downloadFile(redirectUrl, dest).then(resolve).catch(reject);
            return;
          }
        }

        if (response.statusCode !== 200) {
          file.close();
          fs.unlinkSync(dest);
          reject(new Error(`HTTP ${response.statusCode} for ${url}`));
          return;
        }

        response.pipe(file);
        file.on("finish", () => {
          file.close();
          resolve();
        });
      })
      .on("error", (err) => {
        file.close();
        fs.unlinkSync(dest);
        reject(err);
      });
  });
}

async function main() {
  console.log("Downloading stock images...\n");

  const credits: string[] = [
    "# Image Credits",
    "",
    "All stock images used under their respective free licenses.",
    "These are placeholder images — the owner will replace them with original photography.",
    "",
    "| File | Credit | License |",
    "|------|--------|---------|",
  ];

  for (const img of IMAGES) {
    const dest = path.join(PUBLIC_DIR, img.path);
    process.stdout.write(`  ${img.path} ... `);
    try {
      await downloadFile(img.url, dest);
      const stats = fs.statSync(dest);
      console.log(`OK (${Math.round(stats.size / 1024)}KB)`);
    } catch (err) {
      console.log(`FAILED: ${err}`);
    }
    credits.push(`| \`${img.path}\` | ${img.credit} | ${img.license} |`);
  }

  // Generate detector placeholder images (coloured rectangles)
  const detectorPlaceholders = [
    { path: "detectors/placeholder-gofind.jpg", label: "Go-Find 66", color: "#2F6B3D" },
    { path: "detectors/placeholder-goldmonster.jpg", label: "Gold Monster 1000", color: "#C9A227" },
    { path: "detectors/placeholder-equinox.jpg", label: "Equinox 900", color: "#1F5C7A" },
  ];

  for (const det of detectorPlaceholders) {
    const dest = path.join(PUBLIC_DIR, det.path);
    // Create a simple SVG placeholder
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
  <rect width="600" height="800" fill="${det.color}" rx="8"/>
  <text x="300" y="380" text-anchor="middle" fill="white" font-family="system-ui" font-size="28" font-weight="600">${det.label}</text>
  <text x="300" y="420" text-anchor="middle" fill="white" font-family="system-ui" font-size="16" opacity="0.7">Owner photo coming soon</text>
</svg>`;
    const svgDest = dest.replace(".jpg", ".svg");
    fs.writeFileSync(svgDest, svg);
    console.log(`  ${det.path.replace(".jpg", ".svg")} ... OK (placeholder)`);
    credits.push(
      `| \`${det.path.replace(".jpg", ".svg")}\` | Placeholder | Generated |`
    );
  }

  // Write credits file
  const creditsPath = path.join(PUBLIC_DIR, "CREDITS.md");
  fs.writeFileSync(creditsPath, credits.join("\n") + "\n");
  console.log(`\nCredits written to ${creditsPath}`);
  console.log("Done!");
}

main().catch(console.error);
