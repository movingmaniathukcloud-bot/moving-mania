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

const DEFAULT_OG_IMAGE =
  "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TravelAgency",
      "@id": "https://movingmania.in/#organization",
      name: "MovingMania",
      url: "https://movingmania.in",
      logo: "https://movingmania.in/images/logo.png",
      telephone: ["+91-81004-27407", "+91-81004-33161"],
      email: "yourhost.movingmania@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kolkata",
        addressRegion: "West Bengal",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.instagram.com/MovingMania?jplx=bTY2cjkyZjk4aDJ4",
        "https://www.facebook.com/share/1CpoT4JPg1/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://movingmania.in/#website",
      url: "https://movingmania.in",
      name: "MovingMania",
      publisher: { "@id": "https://movingmania.in/#organization" },
    },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "MovingMania — Curated Domestic Group Trips & Expeditions in India",
    template: "%s | MovingMania",
  },
  description:
    "Curated domestic group trips, road trips, adventure journeys, and bespoke itineraries across India crafted for modern explorers.",
  keywords: [
    "MovingMania",
    "group trips India",
    "Manali Kasol trip",
    "Kashmir group tour",
    "East Sikkim tour",
    "Goa group trip",
    "customised India travel",
  ],
  metadataBase: new URL("https://movingmania.in"),
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "MovingMania — Curated Domestic Group Trips & Expeditions in India",
    description:
      "Curated domestic group trips, road trips, adventure journeys, and bespoke itineraries across India crafted for modern explorers.",
    url: "https://movingmania.in",
    siteName: "MovingMania",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "MovingMania curated domestic group trips across India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MovingMania — Curated Domestic Group Trips & Expeditions in India",
    description:
      "Curated domestic group trips, road trips, adventure journeys, and bespoke itineraries across India crafted for modern explorers.",
    images: [DEFAULT_OG_IMAGE],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_SCHEMA),
          }}
        />
        <SmoothScroll />
        <AnnouncementBar />
        <Navbar />
        {children}
      </body>
    </html>
  );
}

