import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "lenis/dist/lenis.css";
import { SmoothScroll } from "./_shared/motion";
import { meta } from "./_shared/text-serenity";

const caslon = localFont({
  src: [
    { path: "./_fonts/caslon-condensed.woff2", weight: "400 700", style: "normal" },
    { path: "./_fonts/caslon-condensed-italic.woff2", weight: "400 700", style: "italic" },
  ],
  variable: "--font-caslon",
});
const forum = localFont({ src: "./_fonts/forum.woff2", weight: "400", variable: "--font-forum" });
const hanken = localFont({ src: "./_fonts/hanken.woff2", weight: "300 700", variable: "--font-hanken" });
// Only used for the rupee sign, which the main file leaves out.
const hankenExt = localFont({
  src: "./_fonts/hanken-ext.woff2",
  weight: "300 700",
  variable: "--font-hanken-ext",
  preload: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});

// Design previews. Kept out of search until one replaces the home page.
export const metadata: Metadata = { ...meta, robots: { index: false, follow: false } };

export default function VersionsLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${caslon.variable} ${forum.variable} ${hanken.variable} ${hankenExt.variable}`}>
      <SmoothScroll />
      {children}
    </div>
  );
}
