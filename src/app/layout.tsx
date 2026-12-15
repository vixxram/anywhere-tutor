import type { Metadata } from "next";
import Link from "next/link";
import { Geist } from "next/font/google";
import { currentUser } from "@/lib/auth";
import { logout } from "./auth-actions";
import { BRAND } from "@/content/brand";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: BRAND.name, template: `%s · ${BRAND.name}` },
  description: BRAND.metaDescription,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-stone-50 text-stone-900">
        <Header />
        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">{children}</main>
        <footer className="border-t border-stone-200 bg-white">
          <div className="mx-auto flex max-w-5xl gap-4 px-6 py-4 text-xs text-stone-500">
            <span>© {BRAND.name}</span>
            <Link href="/legal/privacy">Privacy policy</Link>
            <Link href="/legal/terms">Terms and conditions</Link>
          </div>
        </footer>
      </body>
    </html>
  );
}

async function Header() {
  const user = await currentUser();
  return (
    <header className="border-b border-stone-200 bg-white">
      <nav className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-5 gap-y-2 px-6 py-3 text-sm">
        <Link href="/" className="text-lg font-bold tracking-tight text-indigo-800">{BRAND.name}</Link>
        {user?.role === "student" && (
          <>
            <Link href="/student" className="text-stone-600 hover:text-stone-900">Home</Link>
            <Link href="/student/materials" className="text-stone-600 hover:text-stone-900">Materials</Link>
            <Link href="/student/mocks" className="text-stone-600 hover:text-stone-900">Mock exams</Link>
            <Link href="/student/progress" className="text-stone-600 hover:text-stone-900">Progress</Link>
            <Link href="/student/fees" className="text-stone-600 hover:text-stone-900">Fees</Link>
          </>
        )}
        {user?.role === "owner" && (
          <>
            <Link href="/owner" className="text-stone-600 hover:text-stone-900">Overview</Link>
            <Link href="/owner/people" className="text-stone-600 hover:text-stone-900">People</Link>
          </>
        )}
        {(user?.role === "tutor" || user?.role === "owner") && (
          <>
            <Link href="/tutor" className="text-stone-600 hover:text-stone-900">{user.role === "owner" ? "Tutor view" : "Today"}</Link>
            <Link href="/tutor/topics" className="text-stone-600 hover:text-stone-900">Content</Link>
            <Link href="/tutor/materials" className="text-stone-600 hover:text-stone-900">Materials</Link>
            <Link href="/tutor/mocks" className="text-stone-600 hover:text-stone-900">Mock exams</Link>
            <Link href="/tutor/classrooms" className="text-stone-600 hover:text-stone-900">Classrooms</Link>
            <Link href="/tutor/students" className="text-stone-600 hover:text-stone-900">Students</Link>
            <Link href="/tutor/fees" className="text-stone-600 hover:text-stone-900">Fees</Link>
          </>
        )}
        <span className="ml-auto flex items-center gap-4">
          {user ? (
            <>
              <span className="text-stone-500">{user.name}</span>
              <form action={logout}><button className="text-stone-600 hover:text-stone-900">Sign out</button></form>
            </>
          ) : (
            <>
              <Link href="/login" className="text-stone-600 hover:text-stone-900">Sign in</Link>
              <Link href="/signup" className="rounded-lg bg-indigo-700 px-3 py-1.5 font-medium text-white hover:bg-indigo-800">Sign up</Link>
            </>
          )}
        </span>
      </nav>
    </header>
  );
}
