import type { Metadata } from "next";
import Link from "next/link";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Anywhere Tutor",
  description: "Bar exam preparation: notes, practice and tutor-validated AI feedback.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full bg-stone-50 text-stone-900">
        <header className="border-b border-stone-200 bg-white">
          <nav className="mx-auto flex max-w-5xl items-center gap-6 px-6 py-3 text-sm">
            <Link href="/" className="font-semibold text-indigo-800">
              Anywhere Tutor
            </Link>
            <Link href="/student" className="text-stone-600 hover:text-stone-900">
              Student
            </Link>
            <Link href="/tutor" className="text-stone-600 hover:text-stone-900">
              Tutor
            </Link>
            <span className="ml-auto rounded bg-amber-50 px-2 py-0.5 text-xs text-amber-800">Pilot prototype</span>
          </nav>
        </header>
        <main className="mx-auto max-w-5xl px-6 py-8">{children}</main>
      </body>
    </html>
  );
}
