import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Lightkeeper Group",
  description:
    "Nationwide. Compare a quick cash sale and a full MLS listing side by side, then pick the path that fits.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://lightkeepergroup.com"
  ),
  openGraph: {
    title: "The Lightkeeper Group",
    description:
      "Cash offer, full MLS listing, or hybrid. Compared side by side.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable}`}
    >
      <body className="min-h-screen bg-ink-950 text-sand-50 antialiased">
        <Header />
        <main className="relative z-[2]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
