import { beginMock } from "@/app/acca-actions";
import { SubmitButton } from "@/components/submit-button";
import type { PaperId } from "@/content/acca/info";
import { MOCK } from "@/content/acca/text";

/** A button that starts a numbered mock, or carries on with it. */
export function MockStart({ paper, number, instant, primary = false, className = "", children }: { paper: PaperId; number: number; instant: boolean; primary?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <form action={beginMock} className={className}>
      <input type="hidden" name="paper" value={paper} />
      <input type="hidden" name="number" value={number} />
      <input type="hidden" name="how" value={instant ? "instant" : "timed"} />
      <SubmitButton pending={MOCK.starting} variant={primary ? "primary" : "secondary"} className="min-h-14 w-full">{children}</SubmitButton>
    </form>
  );
}
