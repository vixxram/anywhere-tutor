"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type { NavGroup } from "@/content/navigation";
import { Icon } from "./icons";

const ROOTS = new Set(["/student", "/tutor", "/owner", "/parent"]);

function under(path: string, href: string) {
  return path === href || path.startsWith(`${href}/`);
}

function isActive(path: string, href: string, match: string[] = []) {
  if (match.some((m) => under(path, m))) return true;
  if (ROOTS.has(href)) return path === href;
  return under(path, href);
}

/** The grouped links of the signed-in sidebar, with the current page marked. */
export function SideNav({ groups }: { groups: NavGroup[] }) {
  const path = usePathname();
  return (
    <nav className="space-y-6 text-sm" aria-label="Main">
      {groups.map((g, gi) => (
        <div key={g.title ?? gi}>
          {g.title && <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-ink-400">{g.title}</p>}
          <ul className="space-y-0.5">
            {g.items.map((it) => {
              const on = isActive(path, it.href, it.match);
              return (
                <li key={it.href}>
                  <Link
                    href={it.href}
                    aria-current={on ? "page" : undefined}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 font-medium transition ${
                      on ? "bg-brand-50 text-brand-800" : "text-ink-600 hover:bg-ink-50 hover:text-ink-900"
                    }`}
                  >
                    <Icon name={it.icon} className={`h-[18px] w-[18px] ${on ? "text-brand-600" : "text-ink-400"}`} />
                    {it.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

/** On phones the sidebar folds into a menu button in the top bar. */
export function MobileNav({ groups }: { groups: NavGroup[] }) {
  const path = usePathname();
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [path]);
  return (
    <details ref={ref} className="group lg:hidden">
      <summary className="flex cursor-pointer list-none items-center rounded-lg p-2 text-ink-600 hover:bg-ink-50" aria-label="Menu">
        <Icon name="menu" className="h-5 w-5" />
      </summary>
      <div className="absolute inset-x-0 top-full z-40 max-h-[80vh] overflow-y-auto border-b border-ink-100 bg-white px-4 py-4 shadow-lg">
        <SideNav groups={groups} />
      </div>
    </details>
  );
}

/** Children's phones: the few choices as big tabs along the bottom of the screen. */
export function KidTabBar({ groups }: { groups: NavGroup[] }) {
  const path = usePathname();
  const items = groups.flatMap((g) => g.items);
  return (
    <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-30 border-t border-ink-100 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur print:hidden xl:hidden">
      <ul className="mx-auto flex max-w-md md:max-w-2xl">
        {items.map((it) => {
          const on = isActive(path, it.href, it.match);
          return (
            <li key={it.href} className="flex-1">
              <Link href={it.href} aria-current={on ? "page" : undefined} className={`flex flex-col items-center gap-1 py-2.5 text-[11px] font-bold md:py-3 md:text-sm ${on ? "text-brand-700" : "text-ink-500"}`}>
                <span className={`flex h-9 w-14 items-center justify-center rounded-full transition md:h-11 md:w-20 ${on ? "bg-brand-100" : ""}`}>
                  <Icon name={it.icon} className="h-5 w-5 md:h-6 md:w-6" />
                </span>
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
