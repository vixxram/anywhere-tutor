import Link from "next/link";
import { Icon } from "@/components/icons";
import { VIS_FRENCH } from "@/content/vis-french";

/** The way into the VIS French calls page. Show it only when canSeeVisFrench(user). */
export function VisFrenchLink() {
  return (
    // No prefetch: the VIS portal is asked only when someone opens the page.
    <Link href="/tutor/vis-french" prefetch={false} className="flex items-center gap-3 rounded-xl border border-ink-100 bg-white px-5 py-3 text-sm hover:bg-ink-50">
      <Icon name="video" className="h-5 w-5 shrink-0 text-brand-700" />
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{VIS_FRENCH.title}</span>
        <span className="block text-ink-500">{VIS_FRENCH.link}</span>
      </span>
      <span className="font-semibold text-brand-700">Open →</span>
    </Link>
  );
}
