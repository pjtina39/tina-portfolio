import type { Metadata } from "next";
import { EB_Garamond, Geist, Geist_Mono, Uncial_Antiqua } from "next/font/google";
import { CursorPicker } from "@/components/CursorPicker";
import { Nav } from "@/components/Nav";
import { Ornament } from "@/components/Ornament";
import { PlaceholderBanner } from "@/components/PlaceholderBanner";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const garamond = EB_Garamond({ variable: "--font-garamond", subsets: ["latin"], style: ["normal", "italic"] });
const uncial = Uncial_Antiqua({ variable: "--font-uncial-antiqua", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: "Tina · AI Researcher and Forward Deployed Engineer",
  description:
    "Portfolio: experience, projects, case studies and how each project evolved.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${garamond.variable} ${uncial.variable} h-full antialiased`}>
      <body className="relative isolate flex min-h-full flex-col overflow-x-clip text-ink">
        <PlaceholderBanner />
        <Nav />
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">{children}</main>
        <footer className="mx-auto w-full max-w-5xl px-6 pb-12">
          <Ornament />
          <CursorPicker />
          <p className="mt-8 text-xs text-ink-faint">Built with Next.js and TypeScript · Deployed on Vercel via GitHub Actions CI</p>
        </footer>
      </body>
    </html>
  );
}
