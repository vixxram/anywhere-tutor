"use client";

import { useState } from "react";
import { SCAN_KINDS, SCANNER_TEXT, type ScanKind } from "@/content/scanner";

// The form fields under the scanner, for a learner and for a tutor.

type Terms = { learner: string; learners: string; tutor: string; topic: string };
type Opt = { id: number; title: string };
type Q = { id: number; topic_id: number; prompt: string };

const field = "mt-1 w-full rounded-lg border border-ink-200 p-2 text-sm font-normal";
const label = "block text-sm font-medium text-ink-800";
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

function KindPicker({ kind, setKind }: { kind: ScanKind; setKind: (k: ScanKind) => void }) {
  return (
    <fieldset className="sm:col-span-2">
      <legend className={label}>What is it?</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {(Object.keys(SCAN_KINDS) as ScanKind[]).map((k) => (
          <label key={k} className={`cursor-pointer rounded-lg border px-3 py-2 text-sm ${kind === k ? "border-brand-700 bg-brand-50 font-semibold text-brand-800" : "border-ink-200"}`}>
            <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} className="sr-only" />
            {SCAN_KINDS[k].label}
          </label>
        ))}
      </div>
      <p className="mt-1 text-xs text-ink-500">{SCAN_KINDS[kind].learnerHint}</p>
    </fieldset>
  );
}

function TopicQuestion({ terms, topics, questions, kind, defaultTopic, defaultQuestion, required }: { terms: Terms; topics: Opt[]; questions: Q[]; kind: ScanKind; defaultTopic?: number; defaultQuestion?: number; required?: boolean }) {
  const [topic, setTopic] = useState(defaultTopic ? String(defaultTopic) : "");
  const qs = questions.filter((q) => String(q.topic_id) === topic);
  return (
    <>
      <label className={label}>
        {cap(terms.topic)} {required ? "" : "(optional)"}
        <select name="topic_id" value={topic} onChange={(e) => setTopic(e.target.value)} required={required} className={field}>
          <option value="">Choose...</option>
          {topics.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
        </select>
      </label>
      {kind === "work" && (
        <label className={label}>
          Practice question it answers (optional)
          <select name="question_id" defaultValue={qs.some((q) => q.id === defaultQuestion) ? String(defaultQuestion) : ""} key={topic} disabled={qs.length === 0} className={field}>
            <option value="">{qs.length ? "None" : `No questions for this ${terms.topic}`}</option>
            {qs.map((q) => <option key={q.id} value={q.id}>{q.prompt.slice(0, 110)}{q.prompt.length > 110 ? "..." : ""}</option>)}
          </select>
        </label>
      )}
    </>
  );
}

export function LearnerScanFields({ courseId, terms, topics, questions, defaultTopic, defaultQuestion }: { courseId: number; terms: Terms; topics: Opt[]; questions: Q[]; defaultTopic?: number; defaultQuestion?: number }) {
  const [kind, setKind] = useState<ScanKind>("work");
  const [share, setShare] = useState(true);
  // Coming from a practice question: the learner is handing in work, so ask for feedback by default.
  const [feedback, setFeedback] = useState(Boolean(defaultQuestion));
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="course_id" value={courseId} />
      <KindPicker kind={kind} setKind={setKind} />
      <label className={`${label} sm:col-span-2`}>
        Title
        <input name="title" maxLength={200} placeholder="e.g. Question 2 answer, or Notes on bail" className={field} />
      </label>
      <TopicQuestion terms={terms} topics={topics} questions={questions} kind={kind} defaultTopic={defaultTopic} defaultQuestion={defaultQuestion} required={feedback} />
      <label className={`${label} sm:col-span-2`}>
        Note for your {terms.tutor} (optional)
        <textarea name="message" rows={2} maxLength={2000} placeholder="e.g. I wasn't sure about the second issue." className={field} />
      </label>
      <div className="space-y-3 sm:col-span-2">
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" name="share" checked={share || feedback} disabled={feedback} onChange={(e) => setShare(e.target.checked)} className="mt-1" />
          <span>
            <span className="font-medium">{SCANNER_TEXT.learnerShare}</span>
            <span className="block text-xs text-ink-500">{SCANNER_TEXT.learnerShareHint}</span>
          </span>
        </label>
        {feedback && <input type="hidden" name="share" value="on" />}
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" name="feedback" checked={feedback} onChange={(e) => setFeedback(e.target.checked)} className="mt-1" />
          <span>
            <span className="font-medium">{SCANNER_TEXT.askFeedback}</span>
            <span className="block text-xs text-ink-500">{SCANNER_TEXT.askFeedbackHint(terms.topic)}</span>
          </span>
        </label>
      </div>
    </div>
  );
}

export function TutorScanFields({
  courseId,
  terms,
  topics,
  questions,
  learners,
  classrooms,
  defaultLearner,
}: {
  courseId: number;
  terms: Terms;
  topics: Opt[];
  questions: Q[];
  learners: Opt[];
  classrooms: Opt[];
  defaultLearner?: number;
}) {
  const [target, setTarget] = useState<"learner" | "course">(defaultLearner || learners.length ? "learner" : "course");
  const [kind, setKind] = useState<ScanKind>("work");
  const [mark, setMark] = useState(true);
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <input type="hidden" name="course_id" value={courseId} />
      <fieldset className="sm:col-span-2">
        <legend className={label}>Who is it for?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {(
            [
              ["learner", `One ${terms.learner}`, `Their written work to mark, or notes just for them.`],
              ["course", `The whole course or a classroom`, `Handouts and notes. Saved as a PDF in Materials.`],
            ] as const
          ).map(([v, l, hint]) => (
            <label key={v} className={`flex-1 cursor-pointer rounded-lg border px-3 py-2 text-sm ${target === v ? "border-brand-700 bg-brand-50 text-brand-800" : "border-ink-200"}`}>
              <input type="radio" name="target" value={v} checked={target === v} onChange={() => setTarget(v)} className="sr-only" />
              <span className="font-semibold">{l}</span>
              <span className="block text-xs text-ink-500">{hint}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className={`${label} sm:col-span-2`}>
        Title
        <input name="title" maxLength={200} placeholder={target === "course" ? "e.g. Handout: sentencing principles" : "e.g. Mock exam, question 3"} className={field} />
      </label>

      {target === "learner" ? (
        <>
          <label className={`${label} sm:col-span-2`}>
            {cap(terms.learner)}
            <select name="student_id" required defaultValue={defaultLearner ?? ""} className={field}>
              <option value="" disabled>Choose...</option>
              {learners.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}
            </select>
          </label>
          <KindPicker kind={kind} setKind={setKind} />
          <TopicQuestion terms={terms} topics={topics} questions={questions} kind={kind} required={mark} />
          <label className={`${label} sm:col-span-2`}>
            Note for the {terms.learner} (optional)
            <textarea name="message" rows={2} maxLength={2000} className={field} />
          </label>
          <label className="flex items-start gap-2 text-sm sm:col-span-2">
            <input type="checkbox" name="mark" checked={mark} onChange={(e) => setMark(e.target.checked)} className="mt-1" />
            <span>
              <span className="font-medium">Prepare a first marking for me</span>
              <span className="block text-xs text-ink-500">The pages are read and checked against the {terms.topic}&apos;s notes. You edit the feedback, and the {terms.learner} sees it only when you send it.</span>
            </span>
          </label>
        </>
      ) : (
        <>
          <label className={label}>
            Who sees it
            <select name="classroom_id" defaultValue="" className={field}>
              <option value="">Whole course</option>
              {classrooms.map((r) => <option key={r.id} value={r.id}>Only {r.title}</option>)}
            </select>
          </label>
          <label className={label}>
            Access
            <select name="access" defaultValue="view" className={field}>
              <option value="view">View only, online</option>
              <option value="download">Downloadable</option>
            </select>
          </label>
          <label className={label}>
            {cap(terms.topic)} (optional)
            <select name="topic_id" defaultValue="" className={field}>
              <option value="">None</option>
              {topics.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
            </select>
          </label>
          <label className={label}>
            Note for {terms.learners} (optional)
            <input name="message" maxLength={1000} className={field} />
          </label>
          <label className="flex items-center gap-2 text-sm sm:col-span-2">
            <input type="checkbox" name="publish" defaultChecked /> Publish now
          </label>
        </>
      )}
    </div>
  );
}
