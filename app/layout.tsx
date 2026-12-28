import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { restaurant } from "../content/homepage";
import { VersionsDropdown } from "./versions-dropdown";
import "./styles.css";

const serif = localFont({
  src: [
    { path: "./fonts/cormorant-normal.woff2", weight: "300 700", style: "normal" },
    { path: "./fonts/cormorant-italic.woff2", weight: "300 700", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

const sans = localFont({
  src: [
    { path: "./fonts/lato-400.woff2", weight: "400" },
    { path: "./fonts/lato-700.woff2", weight: "700" },
  ],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(restaurant.site),
  title: restaurant.title,
  description: restaurant.description,
  alternates: { canonical: "/" },
  icons: { icon: "/media/jaman-logo.png" },
  openGraph: {
    title: restaurant.title,
    description: restaurant.description,
    url: restaurant.site,
    siteName: restaurant.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/media/garden-entrance.webp", alt: "Jaman’s stone entrance beneath the trees" }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
        <VersionsDropdown />
      </body>
    </html>
  );
}
