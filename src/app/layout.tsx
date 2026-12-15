import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Geist } from "next/font/google";
import { currentUser } from "@/lib/auth";
import { logout } from "./auth-actions";
import { BRAND } from "@/content/brand";
import { LogoMark } from "@/components/icons";
import { ServiceWorker } from "@/components/install-app";
import { unreadCount } from "@/lib/data";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: BRAND.name, template: `%s · ${BRAND.name}` },
  description: BRAND.metaDescription,
  applicationName: BRAND.name,
  appleWebApp: { capable: true, title: BRAND.name, statusBarStyle: "default" },
  icons: { apple: "/icons/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#4f46e5" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-slate-50 text-slate-900">
        <ServiceWorker />
        <Header />
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">{children}</main>
        <footer className="mt-16 bg-indigo-950 print:hidden text-indigo-100">
          <div className="brand-gradient h-1" />
          <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 sm:grid-cols-3">
            <div>
              <Link href="/" className="flex items-center gap-2 text-lg font-bold text-white"><LogoMark className="h-7 w-7" />{BRAND.name}</Link>
              <p className="mt-3 text-sm text-indigo-200">{BRAND.tagline}.</p>
              <p className="mt-1 text-sm italic text-indigo-300">{BRAND.meaning}</p>
            </div>
            <div className="text-sm">
              <p className="font-semibold text-white">Platform</p>
              <ul className="mt-3 space-y-2 text-indigo-200">
                <li><Link href="/signup" className="hover:text-white">Join a course</Link></li>
                <li><Link href="/login" className="hover:text-white">Sign in</Link></li>
                <li><Link href="/forgot-password" className="hover:text-white">Forgot password</Link></li>
              </ul>
            </div>
            <div className="text-sm">
              <p className="font-semibold text-white">Legal</p>
              <ul className="mt-3 space-y-2 text-indigo-200">
                <li><Link href="/legal/privacy" className="hover:text-white">Privacy policy</Link></li>
                <li><Link href="/legal/terms" className="hover:text-white">Terms and conditions</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-indigo-900 py-4 text-center text-xs text-indigo-300">© {new Date().getFullYear()} {BRAND.name}</div>
        </footer>
      </body>
    </html>
  );
}

async function Header() {
  const user = await currentUser();
  const unread = user ? await unreadCount(user.id) : 0;
  return (
    <header className="sticky top-0 z-30 print:hidden border-b border-slate-200/70 bg-white/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-6 py-3 text-sm">
        <Link href="/" className="mr-2 flex items-center gap-2 text-xl font-bold tracking-tight text-slate-900"><LogoMark />{BRAND.name}</Link>
        {user?.role === "student" && (
          <>
            <Link href="/student" className="font-medium text-slate-600 hover:text-indigo-700">Home</Link>
            <Link href="/student/plan" className="font-medium text-slate-600 hover:text-indigo-700">Study plan</Link>
            <Link href="/student/classes" className="font-medium text-slate-600 hover:text-indigo-700">Classes</Link>
            <Link href="/student/materials" className="font-medium text-slate-600 hover:text-indigo-700">Materials</Link>
            <Link href="/student/quizzes" className="font-medium text-slate-600 hover:text-indigo-700">Quizzes</Link>
            <Link href="/student/mocks" className="font-medium text-slate-600 hover:text-indigo-700">Mock exams</Link>
            <Link href="/student/board" className="font-medium text-slate-600 hover:text-indigo-700">Noticeboard</Link>
            <Link href="/student/progress" className="font-medium text-slate-600 hover:text-indigo-700">Progress</Link>
            <Link href="/student/fees" className="font-medium text-slate-600 hover:text-indigo-700">Fees</Link>
          </>
        )}
        {user?.role === "owner" && (
          <>
            <Link href="/owner" className="font-medium text-slate-600 hover:text-indigo-700">Overview</Link>
            <Link href="/owner/people" className="font-medium text-slate-600 hover:text-indigo-700">People</Link>
          </>
        )}
        {(user?.role === "tutor" || user?.role === "owner") && (
          <>
            <Link href="/tutor" className="font-medium text-slate-600 hover:text-indigo-700">{user.role === "owner" ? "Tutor view" : "Today"}</Link>
            <Link href="/tutor/topics" className="font-medium text-slate-600 hover:text-indigo-700">Content</Link>
            <Link href="/tutor/materials" className="font-medium text-slate-600 hover:text-indigo-700">Materials</Link>
            <Link href="/tutor/quizzes" className="font-medium text-slate-600 hover:text-indigo-700">Quizzes</Link>
            <Link href="/tutor/mocks" className="font-medium text-slate-600 hover:text-indigo-700">Mock exams</Link>
            <Link href="/tutor/classrooms" className="font-medium text-slate-600 hover:text-indigo-700">Classrooms</Link>
            <Link href="/tutor/board" className="font-medium text-slate-600 hover:text-indigo-700">Noticeboard</Link>
            <Link href="/tutor/students" className="font-medium text-slate-600 hover:text-indigo-700">Students</Link>
            <Link href="/tutor/fees" className="font-medium text-slate-600 hover:text-indigo-700">Fees</Link>
          </>
        )}
        <span className="ml-auto flex items-center gap-4">
          {user ? (
            <>
              <Link href="/notifications" aria-label={unread ? `Reminders, ${unread} new` : "Reminders"} className="relative text-slate-600 hover:text-indigo-700">
                <BellIcon />
                {unread > 0 && <span className="absolute -right-2 -top-2 rounded-full bg-fuchsia-600 px-1.5 text-[10px] font-bold text-white">{unread > 9 ? "9+" : unread}</span>}
              </Link>
              <span className="flex items-center gap-2 text-slate-600"><span className="brand-gradient flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white">{user.name.slice(0, 1).toUpperCase()}</span>{user.name}</span>
              <form action={logout}><button className="font-medium text-slate-600 hover:text-indigo-700">Sign out</button></form>
            </>
          ) : (
            <>
              <Link href="/login" className="font-medium text-slate-600 hover:text-indigo-700">Sign in</Link>
              <Link href="/signup" className="brand-gradient rounded-full px-4 py-2 font-semibold text-white shadow-md shadow-fuchsia-500/20 hover:opacity-90">Get started</Link>
            </>
          )}
        </span>
      </nav>
    </header>
  );
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}
