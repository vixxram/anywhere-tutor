import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Geist } from "next/font/google";
import { currentUser, supervisingParent } from "@/lib/auth";
import { LearningTogetherBar } from "@/components/ask";
import { BRAND, CONTACT, MAURITIUS_FLAG, SOCIAL } from "@/content/brand";
import { FlagLine, Icon, MiniFlag, Wordmark } from "@/components/icons";
import { KidTabBar, SideNav, MobileNav } from "@/components/app-nav";
import { navFor, PUBLIC_NAV, ROLE_LABEL } from "@/content/navigation";
import { OfflineSync, SignOutForm } from "@/components/offline/device";
import { ServiceWorker } from "@/components/install-app";
import { TUTOR_PAGES } from "@/content/tutor-pages";
import { AUDIENCE_PAGES } from "@/content/audiences";
import { hasSteps, isHomeSchooled, isKidMode, unreadCount } from "@/lib/data";
import { tutorPlansOn } from "@/lib/plans";
import { isMarker } from "@/lib/acca-written";
import { hasAcca, isAccaOnly } from "@/lib/acca";
import { publicSiteUrl } from "@/lib/url";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });


export const metadata: Metadata = {
  metadataBase: publicSiteUrl(),
  title: { default: `${BRAND.name} · ${BRAND.tagline}`, template: `%s · ${BRAND.name}` },
  description: BRAND.metaDescription,
  applicationName: BRAND.name,
  appleWebApp: { capable: true, title: BRAND.name, statusBarStyle: "default" },
  icons: { apple: "/icons/apple-touch-icon.png" },
  // Link previews when the site is shared (WhatsApp, Facebook, LinkedIn, X). The image is app/opengraph-image.png.
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title: `${BRAND.name} · ${BRAND.headline}`,
    description: BRAND.metaDescription,
    url: "/",
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title: `${BRAND.name} · ${BRAND.headline}`, description: BRAND.metaDescription },
};

export const viewport: Viewport = { themeColor: "#11655c" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const user = await currentUser();
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full bg-white text-ink-900">
        <ServiceWorker />
        {user ? <AppShell user={user}>{children}</AppShell> : <PublicShell>{children}</PublicShell>}
      </body>
    </html>
  );
}

type ShellUser = NonNullable<Awaited<ReturnType<typeof currentUser>>>;

/** Signed in: a fixed sidebar of grouped links, a slim top bar, and the page on soft grey. */
async function AppShell({ user, children }: { user: ShellUser; children: React.ReactNode }) {
  const unread = await unreadCount(user.id);
  const homeSchool = user.role === "student" && (await isHomeSchooled(user.id));
  const together = user.role === "student" ? await supervisingParent() : null;
  const steps = user.role === "student" && hasSteps(user.id);
  const kid = (homeSchool || steps) && (await isKidMode(user.id));
  const acca = user.role === "student" && hasAcca(user.id);
  const accaOnly = acca && !kid && (await isAccaOnly(user.id));
  const groups = navFor(user.role, { homeSchool, kid, steps, acca, accaOnly, marker: user.role === "tutor" && isMarker(user), plan: user.role === "tutor" && tutorPlansOn() });
  const student = user.role === "student" ? user.id : null;
  const initial = user.name.slice(0, 1).toUpperCase();
  return (
    <div className="min-h-screen bg-ink-50">
      {student !== null && <OfflineSync user={student} />}
      {/* Children use the bottom tab bar on phones and tablets (landscape too); the sidebar only on wide screens. */}
      <aside className={`fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-ink-100 bg-white print:hidden ${kid ? "xl:flex" : "lg:flex"}`}>
        <Link href="/" className="flex h-16 items-center px-6"><Wordmark name={BRAND.name} /></Link>
        <div className="flex-1 overflow-y-auto px-3 py-4">
          <SideNav groups={groups} />
        </div>
        <div className="border-t border-ink-100 p-3">
          <div className="flex items-center gap-3 rounded-lg px-3 py-2">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-800">{initial}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{user.name}</p>
              <p className="text-xs text-ink-400">{ROLE_LABEL[user.role] ?? user.role}</p>
            </div>
            <SignOutForm student={student}>
              <button className="rounded-md p-1.5 text-ink-400 hover:bg-ink-50 hover:text-ink-900" aria-label="Sign out" title="Sign out">
                <Icon name="logout" className="h-[18px] w-[18px]" />
              </button>
            </SignOutForm>
          </div>
        </div>
      </aside>

      <div className={kid ? "xl:pl-64" : "lg:pl-64 lg:[--player-left:16rem]"}>
        <header className="sticky top-0 z-20 border-b border-ink-100 bg-white/90 backdrop-blur print:hidden">
          <div className="relative mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-8">
            {!kid && <MobileNav groups={groups} />}
            <Link href="/" className={kid ? "xl:hidden" : "lg:hidden"}><Wordmark name={BRAND.name} /></Link>
            <span className="ml-auto flex items-center gap-2">
              <Link
                href="/notifications"
                aria-label={unread ? `Reminders, ${unread} new` : "Reminders"}
                className="relative rounded-lg p-2 text-ink-500 hover:bg-ink-50 hover:text-ink-900"
              >
                <Icon name="bell" className="h-5 w-5" />
                {unread > 0 && <span className="absolute right-0.5 top-0.5 rounded-full bg-sun-500 px-1.5 text-[10px] font-bold text-white">{unread > 9 ? "9+" : unread}</span>}
              </Link>
              <span className={`flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-800 ${kid ? "xl:hidden" : "lg:hidden"}`} title={user.name}>{initial}</span>
              <SignOutForm student={student} className={kid ? "xl:hidden" : "lg:hidden"}>
                <button className="rounded-lg p-2 text-ink-500 hover:bg-ink-50" aria-label="Sign out"><Icon name="logout" className="h-5 w-5" /></button>
              </SignOutForm>
            </span>
          </div>
        </header>
        {together && <LearningTogetherBar child={user.name} />}
        <main className={`mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 ${kid ? "touch-manipulation pb-32 md:px-10 xl:pb-8" : ""}`}>{children}</main>
        {kid && <KidTabBar groups={groups} />}
      </div>
    </div>
  );
}

/** Signed out: a clean top bar, full-width page sections, and a dark footer. */
function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <header className="sticky top-0 z-30 border-b border-ink-100 bg-white/90 backdrop-blur print:hidden">
        <FlagLine colours={MAURITIUS_FLAG.colours} />
        <nav className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-6 text-sm">
          <Link href="/"><Wordmark name={BRAND.name} /></Link>
          <span className="hidden items-center gap-5 lg:flex">
            {PUBLIC_NAV.map((l) => (
              <Link key={l.href} href={l.href} className="font-medium text-ink-600 hover:text-ink-900">{l.label}</Link>
            ))}
          </span>
          <span className="ml-auto flex items-center gap-2">
            <Link href="/login" className="rounded-lg px-3 py-2 font-semibold text-ink-700 hover:bg-ink-50">Sign in</Link>
            <Link href="/signup" className="hidden rounded-lg bg-brand-700 px-4 py-2 font-semibold text-white hover:bg-brand-800 sm:inline-block">Get started</Link>
            {/* Phones and small tablets: the same links in a drop-down. */}
            <details className="group relative lg:hidden">
              <summary className="flex cursor-pointer list-none items-center rounded-lg p-2 text-ink-700 hover:bg-ink-50" aria-label="Menu">
                <Icon name="menu" className="h-5 w-5" />
              </summary>
              <div className="absolute right-0 top-12 w-60 rounded-xl border border-ink-100 bg-white p-2 shadow-xl">
                {PUBLIC_NAV.map((l) => (
                  <Link key={l.href} href={l.href} className="flex items-center gap-3 rounded-lg px-3 py-2.5 font-medium text-ink-700 hover:bg-ink-50">
                    <Icon name={l.icon} className="h-4 w-4 text-ink-400" />{l.label}
                  </Link>
                ))}
                <Link href="/signup" className="mt-1 block rounded-lg bg-brand-700 px-3 py-2.5 text-center font-semibold text-white hover:bg-brand-800">Get started</Link>
              </div>
            </details>
          </span>
        </nav>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">{children}</main>
      <footer className="bg-ink-950 text-ink-300 print:hidden">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link href="/"><Wordmark name={BRAND.name} dark /></Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">{BRAND.description}</p>
            <p className="mt-3 text-sm italic text-ink-400">{BRAND.meaning}</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {CONTACT.email && <li><a href={`mailto:${CONTACT.email}`} className="hover:text-white">{CONTACT.email}</a></li>}
              {CONTACT.whatsapp && <li><a href={`https://wa.me/${CONTACT.whatsapp}`} className="hover:text-white">WhatsApp</a></li>}
              {SOCIAL.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-white">{s.label}</a></li>
              ))}
            </ul>
          </div>
          <div className="text-sm">
            <p className="font-semibold text-white">Who it&apos;s for</p>
            <ul className="mt-4 space-y-2.5">
              {AUDIENCE_PAGES.map((p) => (
                <li key={p.id}><Link href={`/${p.slug}`} className="hover:text-white">{p.card.title}</Link></li>
              ))}
            </ul>
          </div>
          <div className="text-sm">
            <p className="font-semibold text-white">Platform</p>
            <ul className="mt-4 space-y-2.5">
              <li><Link href="/signup" className="hover:text-white">Join a course</Link></li>
              <li><Link href="/school" className="hover:text-white">Free school, Grades 1 to 13</Link></li>
              <li><Link href="/prof-lakaz" className="hover:text-white">Prof Lakaz for children</Link></li>
              <li><Link href="/acca" className="hover:text-white">ACCA school</Link></li>
              <li><Link href="/exams" className="hover:text-white">Professional exams</Link></li>
              <li><Link href="/skills" className="hover:text-white">Skills courses</Link></li>
              <li><Link href="/signup?as=home" className="hover:text-white">Start a home school</Link></li>
              <li><Link href="/login" className="hover:text-white">Sign in</Link></li>
              <li><Link href="/forgot-password" className="hover:text-white">Forgot password</Link></li>
            </ul>
          </div>
          <div className="text-sm">
            <p className="font-semibold text-white">For your subject</p>
            <ul className="mt-4 space-y-2.5">
              {TUTOR_PAGES.map((p) => (
                <li key={p.slug}><Link href={`/for/${p.slug}`} className="hover:text-white">{p.card.title}</Link></li>
              ))}
            </ul>
          </div>
          <div className="text-sm">
            <p className="font-semibold text-white">Legal</p>
            <ul className="mt-4 space-y-2.5">
              <li><Link href="/safety" className="hover:text-white">AI safety</Link></li>
              <li><Link href="/legal/privacy" className="hover:text-white">Privacy policy</Link></li>
              <li><Link href="/legal/terms" className="hover:text-white">Terms and conditions</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-ink-400 sm:flex-row">
            <span>© {new Date().getFullYear()} {BRAND.name} · {BRAND.productOf}</span>
            <span className="flex items-center gap-2 font-medium text-ink-300"><MiniFlag colours={MAURITIUS_FLAG.colours} label={MAURITIUS_FLAG.label} />{MAURITIUS_FLAG.line}</span>
          </div>
        </div>
        <FlagLine colours={MAURITIUS_FLAG.colours} className="h-1.5" />
      </footer>
    </div>
  );
}
