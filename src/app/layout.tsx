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
    default: "Moving Mania — Curated Domestic Group Trips & Expeditions in India",
    template: "%s | Moving Mania",
  },
  description:
    "Curated domestic group trips, adventure journeys, and experiential travel across India crafted for modern explorers.",
  metadataBase: new URL("https://movingmania.com"),
  openGraph: {
    title: "Moving Mania — Curated Domestic Group Trips & Expeditions in India",
    description:
      "Curated domestic group trips, adventure journeys, and experiential travel across India crafted for modern explorers.",
    siteName: "Moving Mania",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moving Mania — Curated Domestic Group Trips & Expeditions in India",
    description:
      "Curated domestic group trips, adventure journeys, and experiential travel across India crafted for modern explorers.",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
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

