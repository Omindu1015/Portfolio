import type { Metadata } from "next";
import { Bodoni_Moda, Geist_Mono, Public_Sans } from "next/font/google";
import "./globals.css";

const display = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Public_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const utility = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-utility",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ominduvivandith.netlify.app"),
  title: {
    default: "Omindu Vivandith — Full-stack developer",
    template: "%s — Omindu Vivandith",
  },
  description:
    "Full-stack developer in Colombo building useful systems from interfaces to APIs, with ongoing GIS and machine-learning research.",
  keywords: [
    "Omindu Vivandith",
    "full-stack developer",
    "React developer",
    "Next.js developer",
    "Sri Lanka",
    "GIS",
    "machine learning",
  ],
  authors: [{ name: "Omindu Vivandith" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Omindu Vivandith — Full-stack developer",
    description:
      "Useful systems from interfaces to APIs, plus ongoing GIS and ML research.",
    url: "/",
    siteName: "Omindu Vivandith",
    type: "website",
    images: [
      {
        url: "/images/location-intelligence-concept.png",
        width: 1536,
        height: 1024,
        alt: "Editorial map visual for Omindu Vivandith's portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Omindu Vivandith — Full-stack developer",
    description:
      "Useful systems from interfaces to APIs, plus ongoing GIS and ML research.",
    images: ["/images/location-intelligence-concept.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${utility.variable}`}>
      <body>{children}</body>
    </html>
  );
}
