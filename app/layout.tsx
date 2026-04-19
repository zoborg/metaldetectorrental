import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Metal Detector Hire Sydney | Freshwater Surf Club",
    template: "%s | Metal Detector Hire Sydney",
  },
  description:
    "Rent, recover, or explore with Minelab detectors in Sydney. Based at Freshwater Surf Club on the Northern Beaches. Test on the sand before you leave.",
  metadataBase: new URL("https://metaldetectorhire.com.au"),
  openGraph: {
    type: "website",
    locale: "en_AU",
    siteName: "Metal Detector Hire",
    images: [
      {
        url: "/images/og/og-default.svg",
        width: 1200,
        height: 630,
        alt: "Metal Detector Hire — Freshwater Surf Club, Sydney",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
