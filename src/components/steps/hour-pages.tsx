import Image from "next/image";
import { STEPS_PUBLIC } from "@/content/steps/parent-text";

/** Three real pages of the Activity Hour, side by side (made from the printed samples). */
export function HourPages({ className = "" }: { className?: string }) {
  return (
    <div className={`grid grid-cols-3 ${className}`}>
      {STEPS_PUBLIC.hour.pictures.map((p) => (
        <Image key={p.src} src={p.src} alt={p.alt} width={496} height={702} unoptimized className="h-auto w-full rounded-md bg-white shadow-md ring-1 ring-ink-200" />
      ))}
    </div>
  );
}
