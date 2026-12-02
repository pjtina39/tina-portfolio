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
        <footer className="bg-ink text-moon">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
            <p className="flex items-center gap-3 font-serif text-base text-jasmine">
              <Seal size={26} />
              Tina Zeng
            </p>
            <p className="text-xs text-moon/70">Built with Next.js and TypeScript · Deployed on Vercel via GitHub Actions CI</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
