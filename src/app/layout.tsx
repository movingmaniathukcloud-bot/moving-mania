import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf8f5" },
    { media: "(prefers-color-scheme: dark)", color: "#191816" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Moving Mania — Curated Expeditions & Bespoke Journeys",
    template: "%s | Moving Mania",
  },
  description:
    "Curated journeys, expedition routes, and bespoke travel experiences crafted for mindful explorers.",
  metadataBase: new URL("https://movingmania.com"),
  openGraph: {
    title: "Moving Mania — Curated Expeditions & Bespoke Journeys",
    description:
      "Curated journeys, expedition routes, and bespoke travel experiences crafted for mindful explorers.",
    siteName: "Moving Mania",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moving Mania — Curated Expeditions & Bespoke Journeys",
    description:
      "Curated journeys, expedition routes, and bespoke travel experiences crafted for mindful explorers.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground">
        <SmoothScroll />
        <AnnouncementBar />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
