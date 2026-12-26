import type { Metadata } from "next";
import Link from "next/link";
import { NOT_FOUND } from "@/content/brand";

export const metadata: Metadata = { title: NOT_FOUND.title };

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl py-20 text-center">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{NOT_FOUND.title}</h1>
      <p className="mt-4 text-lg text-ink-500">{NOT_FOUND.text}</p>
      <Link href="/" className="mt-8 inline-flex rounded-lg bg-brand-700 px-6 py-3.5 font-semibold text-white hover:bg-brand-800">{NOT_FOUND.cta}</Link>
    </div>
  );
}
