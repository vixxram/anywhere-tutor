import { PlayerProvider } from "@/components/acca/player";
import { ACCA } from "@/content/acca/text";

export default function AccaLayout({ children }: LayoutProps<"/student/exams">) {
  return (
    <PlayerProvider>
      {children}
      <p className="mt-12 border-t border-ink-100 pt-4 text-xs leading-relaxed text-ink-500">{ACCA.allDisclaimer}</p>
    </PlayerProvider>
  );
}
