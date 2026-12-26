import Link from "next/link";
import { Card, PageTitle } from "@/components/ui";
import { PrintButton } from "@/components/print-button";
import { SubmitButton } from "@/components/submit-button";
import { AnswerPage, PaperSheet } from "@/components/steps/paper";
import { PackView } from "@/components/steps/pack";
import { StepsTabs } from "@/components/steps/parent";
import { recordPaperSheet } from "@/app/steps-actions";
import { buildSheet, pathOf, type Sheet } from "@/content/steps/engine";
import { isLevel, isStepsSubject, STEPS_SUBJECTS } from "@/content/steps/levels";
import { STEPS_LOOK, STEPS_NAMES } from "@/content/steps/look";
import { buildPack, hasPack, type Pack } from "@/content/steps/pack";
import { unitInfo } from "@/content/steps";
import { PACK_TEXT as P, PRINT_TEXT as T } from "@/content/steps/parent-text";
import { openSheet, stepsTracks } from "@/lib/steps";
import { pickChild } from "../child";

export const metadata = { title: T.title };

const on = "bg-brand-700 text-white", off = "border border-ink-200 bg-white text-ink-700 hover:bg-ink-50";

/** The child's next sheet (or five) on paper, or a sample of any step. */
export default async function PrintSteps({ searchParams }: PageProps<"/parent/prof-lakaz/print">) {
  const p = await searchParams;
  const { kids, child } = await pickChild(p.child);
  const tracks = child ? stepsTracks(child.id).filter((t) => t.status !== "paused") : [];
  const subject = isStepsSubject(p.subject) ? p.subject : (tracks[0]?.subject ?? "maths");
  const path = pathOf(subject);
  const level = Number(p.level), step = Number(p.step);
  const sample = p.level !== undefined && isLevel(level, subject) && Number.isInteger(step) && step >= 0 && step < path.length;
  const many = p.n === "5";
  const whole = p.n === "unit";
  let sheets: Sheet[] = [];
  let openId = 0;
  let unitSteps: number[] = [];
  if (sample) sheets = [buildSheet(level, subject, step, 20270111)];
  else if (child) {
    const open = openSheet(child.id, subject);
    if (open && open.sheet.kind !== "placement") {
      openId = open.id;
      if (whole) unitSteps = path.map((s, i) => ({ s, i })).filter((x) => x.s.units.length === 1 && x.s.units[0] === path[open.sheet.step].units[0]).map((x) => x.i);
      const more = many ? Math.min(4, path.length - 1 - open.sheet.step) : 0;
      // The sheets after the first are for the next steps, made from the same number so a reprint is the same.
      sheets = whole && unitSteps.length
        ? unitSteps.map((st) => buildSheet(open.sheet.level, subject, st, child.id * 1009 + open.sheet.level * 131 + st))
        : [open.sheet, ...Array.from({ length: more }, (_, i) => buildSheet(open.sheet.level, subject, open.sheet.step + i + 1, open.id * 100 + i))];
    }
  }
  // Activity pack: hands-on pages for the unit the child is on, for the younger children.
  const track = tracks.find((t) => t.subject === subject);
  const canPack = !sample && Boolean(track && track.status === "active" && hasPack(subject));
  const packing = canPack && p.pack !== undefined;
  const version = Number.isInteger(Number(p.pack)) ? Math.max(1, Math.min(99, Number(p.pack))) : 1;
  let pack: Pack | null = null;
  if (packing && child && track) {
    const unit = path[track.step].units[0];
    pack = buildPack(track.level, subject, unit, child.id * 7919 + track.level * 131 + unit * 17 + version);
  }
  const c = child ? `&child=${child.id}` : "";
  const name = sample ? "" : (child?.name.split(" ")[0] ?? "");
  return (
    <div>
      <div className="print:hidden">
        <PageTitle title={sample ? T.sample : T.title} actions={(packing ? pack?.pages.length : sheets.length) ? <PrintButton /> : undefined} />
        <StepsTabs kids={kids} child={child?.id ?? null} at="print" />
        {!sample && (
          <>
            <p className="mb-4 max-w-3xl text-ink-600">{packing ? P.intro : T.intro}</p>
            {packing && <p className="mb-4 max-w-3xl text-sm font-semibold text-ink-700">{P.need}</p>}
            <div className="mb-6 flex flex-wrap gap-2 text-sm font-semibold">
              {STEPS_SUBJECTS.filter((s) => tracks.some((t) => t.subject === s)).map((s) => <Link key={s} href={`?subject=${s}${packing ? "&pack=1" : many ? "&n=5" : ""}${c}`} className={`inline-flex min-h-10 items-center rounded-full px-4 ${s === subject ? on : off}`}>{STEPS_LOOK[s].emoji}&nbsp;{STEPS_NAMES[s]}</Link>)}
              <span className="w-4" />
              <Link href={`?subject=${subject}${c}`} className={`inline-flex min-h-10 items-center rounded-full px-4 ${many || whole || packing ? off : on}`}>{T.one}</Link>
              <Link href={`?subject=${subject}&n=5${c}`} className={`inline-flex min-h-10 items-center rounded-full px-4 ${many && !packing ? on : off}`}>{T.five}</Link>
              <Link href={`?subject=${subject}&n=unit${c}`} className={`inline-flex min-h-10 items-center rounded-full px-4 ${whole && !packing ? on : off}`}><span aria-hidden>📚</span>&nbsp;{T.unit}</Link>
              {canPack && <Link href={`?subject=${subject}&pack=1${c}`} className={`inline-flex min-h-10 items-center rounded-full px-4 ${packing ? on : off}`}><span aria-hidden>✂️</span>&nbsp;{P.tab}</Link>}
              {packing && <Link href={`?subject=${subject}&pack=${version + 1}${c}`} className={`inline-flex min-h-10 items-center rounded-full px-4 ${off}`}>{P.another}</Link>}
            </div>
            {packing && pack && !pack.pages.length && <Card><p>{P.none}</p></Card>}
            {!packing && !sheets.length && <Card><p>{T.needsCheck}</p></Card>}
            {!packing && whole && sheets.length > 0 && <p className="mb-6 max-w-3xl text-sm font-semibold text-ink-700">{T.unitIntro(sheets.length, unitInfo(sheets[0].level, subject, pathOf(subject)[sheets[0].step].units[0]).title)}</p>}
            {!packing && !whole && sheets.length > 0 && child && (
              <Card className="mb-6">
                <p className="font-semibold">{T.record}</p>
                <p className="mb-3 text-sm text-ink-500">{T.recordHelp}</p>
                <form action={recordPaperSheet} className="flex flex-wrap items-end gap-3 text-sm">
                  <input type="hidden" name="child_id" value={child.id} />
                  <input type="hidden" name="subject" value={subject} />
                  <input type="hidden" name="sheet_id" value={openId} />
                  <label className="font-medium">{T.right} ({T.outOf(sheets[0].questions.length)})<input name="score" type="number" required min={0} max={sheets[0].questions.length} className="mt-1 block w-32 rounded-lg border border-ink-200 p-2" /></label>
                  <label className="font-medium">{T.minutes}<input name="minutes" type="number" min={0} max={180} className="mt-1 block w-24 rounded-lg border border-ink-200 p-2" /></label>
                  <SubmitButton pending="Saving...">{T.recordButton}</SubmitButton>
                </form>
              </Card>
            )}
          </>
        )}
      </div>
      {packing && pack && child && <PackView pack={pack} subject={subject} level={track!.level} name={name} />}
      {!packing && sheets.length > 0 && (
        <div className="space-y-6">
          {sheets.map((s, i) => <PaperSheet key={i} sheet={s} name={name} first={i === 0} />)}
          <AnswerPage sheets={sheets} />
        </div>
      )}
    </div>
  );
}
