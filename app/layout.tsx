import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/dm-serif-display/latin-400.css";
import "@fontsource/dm-serif-display/latin-400-italic.css";
import "./globals.css";
import "./portfolio.css";
import "./booking.css";
import { name } from "@/lib/contact";

export const metadata: Metadata = {
  title: [name, "Balloon styling & event decoration"]
    .filter(Boolean)
    .join(" | "),
  description:
    "Explore " +
    (name ? name + "’s " : "") +
    "balloon arches, birthday surprises and grand opening displays. Share your date, venue and ideas for a WhatsApp booking enquiry.",
};
export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top">{children}</body>
    </html>
  );
}
