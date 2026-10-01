import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Orbitra Estate | Architecture Beyond Expectation",
  description:
    "Bespoke luxury real estate agency crafting timeless residences where design, nature, and architectural craftsmanship exist in perfect harmony.",
  keywords: [
    "Luxury Real Estate",
    "Bespoke Modern Architecture",
    "Aman Residences style",
    "Modern Villas",
    "Orbitra Estate",
    "Architectural Exhibition",
  ],
  authors: [{ name: "Orbitra Estate" }],
  openGraph: {
    title: "Orbitra Estate | Architecture Beyond Expectation",
    description:
      "Bespoke luxury real estate agency crafting timeless residences where design, nature, and architectural craftsmanship exist in perfect harmony.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-ivory text-charcoal selection:bg-gold selection:text-charcoal overflow-x-hidden">
        <SmoothScroll>
          <CustomCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
