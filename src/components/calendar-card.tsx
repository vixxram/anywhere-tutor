import { Card } from "./ui";
import { SubmitButton } from "./submit-button";
import { renewCalendarLink } from "@/app/actions";

/** Links that add the user's classes to Google, Apple or Outlook calendar, kept up to date. */
export function CalendarCard({ feedUrl }: { feedUrl: string }) {
  const webcal = feedUrl.replace(/^https?:/, "webcal:");
  const google = `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcal)}`;
  return (
    <Card>
      <h2 className="font-semibold">Put your classes in your calendar</h2>
      <p className="mt-1 text-sm text-slate-600">
        Every class appears in your phone&apos;s calendar with a reminder 30 minutes before. New, moved and cancelled classes update by themselves.
      </p>
      <div className="mt-3 flex flex-wrap gap-2 text-sm">
        <a href={google} target="_blank" rel="noreferrer" className="rounded-xl bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700">Google Calendar</a>
        <a href={webcal} className="rounded-xl border border-slate-300 bg-white px-4 py-2 font-semibold hover:bg-indigo-50">iPhone, Mac or Outlook</a>
      </div>
      <details className="mt-3 text-xs text-slate-500">
        <summary className="cursor-pointer">Other calendar apps</summary>
        <p className="mt-2">Subscribe to this address. Keep it to yourself: anyone who has it can see your class times.</p>
        <input readOnly value={feedUrl} className="mt-1 w-full rounded border border-slate-300 p-1.5 font-mono" />
        <form action={renewCalendarLink} className="mt-2">
          <SubmitButton pending="..." variant="secondary">Make a new address (the old one stops working)</SubmitButton>
        </form>
      </details>
    </Card>
  );
}
