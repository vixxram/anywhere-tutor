import Link from "next/link";
import type { VideoCard } from "@/lib/videos";
import { clockText, VIDEO_TEXT as T } from "@/content/videos";

/** Videos as cards, with how much was watched. */
export function VideoCards({ videos }: { videos: VideoCard[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {videos.map((v) => (
        <li key={v.id}>
          <Link href={`/student/videos/${v.id}`} className="flex h-full gap-3 rounded-xl border border-ink-100 bg-white p-3 hover:border-brand-300">
            <span aria-hidden className={`flex h-16 w-24 shrink-0 items-center justify-center rounded-lg pl-0.5 text-xl text-white ${v.done ? "bg-emerald-700" : "bg-brand-900"}`}>{v.done ? "✓" : "▶"}</span>
            <span className="min-w-0 flex-1 text-sm">
              <span className="block font-semibold">{v.title}</span>
              <span className="block text-xs text-ink-500">{[v.topic_title, v.duration ? clockText(v.duration) : null].filter(Boolean).join(" · ")}</span>
              {v.percent > 0 && !v.done && <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-ink-100"><span className="block h-full bg-brand-500" style={{ width: `${v.percent}%` }} /></span>}
              {v.done && <span className="text-xs font-semibold text-emerald-700">{T.watched}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
