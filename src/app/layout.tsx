import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Navbar } from "@/components/layout/navbar";
import { SmoothScroll } from "@/components/layout/smooth-scroll";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#014D5B" },
    { media: "(prefers-color-scheme: dark)", color: "#014D5B" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "Moving Mania — Curated Expeditions & Group Trips",
    template: "%s | Moving Mania",
  },
  description:
    "Curated group trips, adventure journeys, and bespoke travel experiences crafted for modern explorers.",
  metadataBase: new URL("https://movingmania.com"),
  openGraph: {
    title: "Moving Mania — Curated Expeditions & Group Trips",
    description:
      "Curated group trips, adventure journeys, and bespoke travel experiences crafted for modern explorers.",
    siteName: "Moving Mania",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moving Mania — Curated Expeditions & Group Trips",
    description:
      "Curated group trips, adventure journeys, and bespoke travel experiences crafted for modern explorers.",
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
      className={`${poppins.variable} font-sans h-full antialiased`}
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

