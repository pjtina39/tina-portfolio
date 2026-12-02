import type { Metadata } from "next";
import { Geist, Geist_Mono, Libre_Baskerville } from "next/font/google";
import { Nav } from "@/components/Nav";
import { PetalTrail } from "@/components/PetalTrail";
import { Seal } from "@/components/Seal";
import { PlaceholderBanner } from "@/components/PlaceholderBanner";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// Baskerville: an English book face from the 1750s, for the headings.
const baskerville = Libre_Baskerville({ variable: "--font-baskerville", subsets: ["latin"], weight: ["400", "700"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "Applied AI & Data Science Portfolio | Tina Zeng",
  description:
    "Applied AI and data science portfolio: projects, case studies, technical toolkit and contact.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${baskerville.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col overflow-x-clip text-ink">
        <PetalTrail />
        <PlaceholderBanner />
        <Nav />
        <main className="flex-1">{children}</main>
        <footer className="mx-auto w-full max-w-3xl px-6 pb-12">
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-inkgray/50 pt-6 text-xs text-ink-faint">
            <p className="flex items-center gap-2.5">
              <Seal size={20} />© 2026 Tina Zeng
            </p>
            <p>Built with Next.js and TypeScript · Deployed on Vercel</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
