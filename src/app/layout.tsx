import type { Metadata } from "next";
import { Fraunces, Geist_Mono, Inter } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Seal } from "@/components/Seal";
import { PlaceholderBanner } from "@/components/PlaceholderBanner";
import "./globals.css";

// Inter for body text, Fraunces (a warm, soft serif) for headings, Geist Mono for small labels.
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Applied AI & Data Science Portfolio | Tina Zeng",
  description:
    "Applied AI and data science portfolio: projects, case studies, technical toolkit and contact.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${geistMono.variable} ${fraunces.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col overflow-x-clip text-ink">
        <PlaceholderBanner />
        <Nav />
        <main className="flex-1">{children}</main>
        <footer className="bg-chrome text-moon">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
            <Seal size={26} />
            <p className="text-xs text-moon/70">Tina Zeng · Built with Next.js and TypeScript · Deployed on Vercel</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
