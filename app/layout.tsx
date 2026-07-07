import type { Metadata } from "next";
import Link from "next/link";
import { Pixelify_Sans, DotGothic16 } from "next/font/google";
import PixelDog from "@/components/PixelDog";
import "./globals.css";

const pixelify = Pixelify_Sans({
  variable: "--font-pixelify",
  subsets: ["latin"],
});

const dotGothic = DotGothic16({
  variable: "--font-dotgothic",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tail Tavern",
  description: "A little adoption board. Every dog wins.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pixelify.variable} ${dotGothic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="relative overflow-hidden border-b-4 border-cocoa bg-parchment">
          <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
            <Link href="/" className="flex items-baseline gap-3">
              <span className="font-display text-2xl font-bold tracking-wide">
                Tail Tavern
              </span>
              <span className="hidden text-sm text-fawn sm:inline">
                adoption board
              </span>
            </Link>
            <Link
              href="/dogs/new"
              className="btn-key bg-kibble px-4 py-1.5 text-base text-cocoa"
            >
              + Add dog
            </Link>
          </div>
          {/* signature: resident dog trotting along the header's ground line, puppy in tow */}
          <div className="dog-walk pointer-events-none absolute bottom-0 left-0 z-0">
            <PixelDog size={44} />
          </div>
          <div className="dog-walk-puppy pointer-events-none absolute bottom-0 left-0 z-0">
            <PixelDog size={26} />
          </div>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="border-t-4 border-cocoa bg-parchment py-3 text-center font-display text-sm text-fawn">
          Tail Tavern · every dog wins
        </footer>
      </body>
    </html>
  );
}
