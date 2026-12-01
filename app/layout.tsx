import type { Metadata } from "next";
import { Alegreya_Sans, Federo } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import MobileBar from "@/components/MobileBar";
import "./globals.css";

const body = Alegreya_Sans({ variable: "--font-alegreya-sans", subsets: ["latin"], weight: ["400", "500", "700"] });
const display = Federo({ variable: "--font-federo", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: { default: "Silong Slow Bar | Tagaytay (concept)", template: "%s | Silong Slow Bar (concept)" },
  description: "Unofficial portfolio concept for Silong Slow Bar, a coffee house in Tagaytay.",
  openGraph: { type: "website", siteName: "Silong Slow Bar (concept)", locale: "en_PH" },
  twitter: { card: "summary_large_image" },
  // Unofficial concept: keep it out of search results.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${body.variable} ${display.variable} antialiased`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-paper focus:px-4 focus:py-2">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
