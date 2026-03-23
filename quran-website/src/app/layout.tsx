import type { Metadata } from "next";
import { Playfair_Display, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "NurulQuran — Light of the Noble Quran",
  description:
    "Explore the Noble Quran with beautiful recitations, translations in 50+ languages, AI-powered study tools, and a thriving global community. Your gateway to Quranic wisdom.",
  keywords: [
    "Quran", "Noble Quran", "Quran online", "Quran translation", "Quran recitation",
    "Islamic", "Muslim", "Surah", "Ayah", "Tafsir", "Quran AI",
  ],
  authors: [{ name: "NurulQuran Team" }],
  creator: "NurulQuran",
  publisher: "NurulQuran",
  robots: "index, follow",
  openGraph: {
    title: "NurulQuran — Light of the Noble Quran",
    description:
      "Explore the Noble Quran with beautiful recitations, translations, and AI-powered study tools.",
    url: "https://nurulquran.com",
    siteName: "NurulQuran",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NurulQuran — Light of the Noble Quran",
    description: "Explore the Noble Quran with beautiful recitations and AI tools.",
    creator: "@nurulquran",
  },
  alternates: {
    canonical: "https://nurulquran.com",
    languages: {
      "en": "https://nurulquran.com/en",
      "ar": "https://nurulquran.com/ar",
      "ur": "https://nurulquran.com/ur",
    },
  },
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
  },
  themeColor: "#0A0A0F",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${sourceSans.variable}`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-ink text-parchment font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
