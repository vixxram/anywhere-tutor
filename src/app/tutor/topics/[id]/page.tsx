import { notFound } from "next/navigation";
import { Card, LevelBadge, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { addSubtopic, resolveSectionImport, uploadSectionPhotos, deleteQuestion, deleteRecording, saveQuestion, saveRecording, setTopicStatus, updateSubtopic, updateTopic } from "@/app/actions";
import { getTopic, listSectionImports, listTopics } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { canAccess, courseIdsFor } from "@/lib/scope";
import { courseType, type CourseType } from "@/content/course-types";
import type { Question, Recording } from "@/lib/types";
import { FEATURES_ON } from "@/content/features";

const field = "mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm font-normal";

export default async function TutorTopic({ params }: PageProps<"/tutor/topics/[id]">) {
  const { id } = await params;
  const user = await requireUser("tutor");
  if (!canAccess(user, { topicId: Number(id) })) notFound();
  const data = await getTopic(Number(id), { forTutor: true });
  if (!data) notFound();
  const { topic, subtopics, authorities, questions, recordings } = data;
  const ct = courseType(topic.course_type);
  // Questions can move to another topic of the same course.
  const allTopics = (await listTopics({ forTutor: true, courseIds: courseIdsFor(user) })).filter((t) => t.course_id === topic.course_id);
  const pending = await listSectionImports(topic.id);
  const approved = questions.filter((q) => q.status === "approved").length;
  const published = topic.status === "published";

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={`${topic.course_title} · ${topic.course}`} title={topic.title} back={{ href: `/tutor/topics?course=${topic.course_id}`, label: "Course content" }} />

      <Card className="flex flex-wrap items-center gap-4">
        <div className="flex-1 text-sm">
          <p className="font-medium">{published ? `Published: ${ct.terms.learners} can see this ${ct.terms.topic}.` : `Draft: ${ct.terms.learners} cannot see this ${ct.terms.topic} yet.`}</p>
          <p className="text-slate-600">{subtopics.length} sections · {authorities.length} {ct.sourcesLabel.toLowerCase()} · {approved} of {questions.length} questions approved</p>
        </div>
        <form action={setTopicStatus}>
          <input type="hidden" name="topic_id" value={topic.id} />
          <input type="hidden" name="status" value={published ? "draft" : "published"} />
          <SubmitButton pending="Saving..." variant={published ? "secondary" : "primary"}>{published ? "Unpublish" : `Publish ${ct.terms.topic}`}</SubmitButton>
        </form>
      </Card>

      <Card>
        <h2 className="mb-3 font-semibold capitalize">{ct.terms.topic} details</h2>
        <form action={updateTopic} className="space-y-3">
          <input type="hidden" name="topic_id" value={topic.id} />
          <label className="block text-sm font-medium">Title<input name="title" defaultValue={topic.title} required className={field} /></label>
          <label className="block text-sm font-medium">Subject<input name="course" defaultValue={topic.course} required className={field} /></label>
          <label className="block text-sm font-medium">Summary<textarea name="summary" defaultValue={topic.summary} rows={3} className={field} /></label>
          <SubmitButton pending="Saving..." variant="secondary">Save details</SubmitButton>
        </form>
      </Card>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Notes ({subtopics.length} sections)</h2>
        <p className="text-sm text-slate-600">Check each section against your original notes. The study helper and first marking use exactly this text.</p>
        {subtopics.map((s) => (
          <details key={s.id} className="rounded-xl border border-slate-200 bg-white shadow-sm">
            <summary className="cursor-pointer px-5 py-3 font-medium"><span className="mr-2 text-slate-400">{s.position}.</span>{s.title}</summary>
            <form action={updateSubtopic} className="space-y-3 border-t border-slate-100 px-5 py-4">
              <input type="hidden" name="topic_id" value={topic.id} />
              <input type="hidden" name="subtopic_id" value={s.id} />
              <label className="block text-sm font-medium">Section title<input name="title" defaultValue={s.title} required className={field} /></label>
              <label className="block text-sm font-medium">Notes (Markdown)<textarea name="body" defaultValue={s.body} required rows={14} className={`${field} font-mono`} /></label>
              <SubmitButton pending="Saving..." variant="secondary">Save section</SubmitButton>
            </form>
          </details>
        ))}
        {pending.map((p) => (
          <Card key={p.id} className="border-indigo-200 bg-indigo-50/40">
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">From your photos · {p.filename}</p>
            {p.status === "processing" && <p className="mt-1 text-sm text-slate-600">Transcribing (about a minute). Refresh to check.</p>}
            {p.status === "failed" && (
              <form action={resolveSectionImport} className="mt-1 flex items-center gap-3 text-sm">
                <span className="text-red-700">Failed: {p.error}</span>
                <input type="hidden" name="import_id" value={p.id} />
                <button name="decision" value="discard" className="text-slate-600 underline">Dismiss</button>
              </form>
            )}
            {p.status === "ready" && p.section && (
              <form action={resolveSectionImport} className="mt-2 space-y-3">
                <p className="text-sm text-slate-600">Check the transcription against your pages and correct anything marked [unclear] before adding it.</p>
                <input type="hidden" name="import_id" value={p.id} />
                <label className="block text-sm font-medium">Section title<input name="title" defaultValue={p.section.title} required className={field} /></label>
                <label className="block text-sm font-medium">Notes (Markdown)<textarea name="body" defaultValue={p.section.body} required rows={12} className={`${field} font-mono`} /></label>
                <div className="flex gap-3">
                  <button name="decision" value="add" className="rounded-lg bg-indigo-700 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-800">Add to notes</button>
                  <button name="decision" value="discard" formNoValidate className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm">Discard</button>
                </div>
              </form>
            )}
          </Card>
        ))}
        <details className="rounded-xl border border-dashed border-slate-300 bg-white">
          <summary className="cursor-pointer px-5 py-3 font-medium text-indigo-700">+ Add a section from photos of your notes</summary>
          <form action={uploadSectionPhotos} className="space-y-3 border-t border-slate-100 px-5 py-4">
            <p className="text-sm text-slate-600">Take photos of one or a few pages (handwritten or printed), in order. They are typed up for you to check before they are added.</p>
            <input type="hidden" name="topic_id" value={topic.id} />
            <input type="hidden" name="course_id" value={topic.course_id} />
            <input type="file" name="files" multiple required accept="image/*,application/pdf" className="block w-full text-sm" />
            <SubmitButton pending="Uploading..." variant="secondary">Transcribe pages</SubmitButton>
          </form>
        </details>
        <details className="rounded-xl border border-dashed border-slate-300 bg-white">
          <summary className="cursor-pointer px-5 py-3 font-medium text-indigo-700">+ Type a section of notes</summary>
          <form action={addSubtopic} className="space-y-3 border-t border-slate-100 px-5 py-4">
            <input type="hidden" name="topic_id" value={topic.id} />
            <label className="block text-sm font-medium">Section title<input name="title" required className={field} /></label>
            <label className="block text-sm font-medium">Notes (Markdown)<textarea name="body" required rows={10} className={`${field} font-mono`} /></label>
            <SubmitButton pending="Saving..." variant="secondary">Add section</SubmitButton>
          </form>
        </details>
      </section>

      {FEATURES_ON.recordings && <section className="space-y-3">
        <h2 className="text-lg font-semibold">Class recordings ({recordings.length})</h2>
        <p className="text-sm text-slate-600">
          Link the Zoom recording and add its transcript (upload Zoom&apos;s .vtt file, or paste text). With &quot;Use for the study helper and marking&quot; ticked, the study helper and marking also draw on what you said in class.
        </p>
        {recordings.map((r) => (
          <details key={r.id} className="rounded-xl border border-slate-200 bg-white shadow-sm">
            <summary className="flex cursor-pointer items-center gap-3 px-5 py-3">
              <span className="flex-1 text-sm font-medium">{r.title}</span>
              <span className="text-xs text-slate-500">{r.recorded_on ?? ""}</span>
              <span className="text-xs text-slate-500">{r.transcript ? `${Math.round(r.transcript.length / 1000)}k chars` : "no transcript"}</span>
              <span className={`rounded-full px-2 py-0.5 text-xs ${r.status === "published" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                {r.status === "published" ? "Shared" : "Draft"}
              </span>
            </summary>
            <div className="space-y-3 border-t border-slate-100 px-5 py-4">
              <RecordingForm topicId={topic.id} r={r} ct={ct} />
              <form action={deleteRecording}>
                <input type="hidden" name="topic_id" value={topic.id} />
                <input type="hidden" name="recording_id" value={r.id} />
                <button className="text-xs text-red-700 hover:underline">Delete recording</button>
              </form>
            </div>
          </details>
        ))}
        <details className="rounded-xl border border-dashed border-slate-300 bg-white">
          <summary className="cursor-pointer px-5 py-3 font-medium text-indigo-700">+ Add a class recording</summary>
          <div className="border-t border-slate-100 px-5 py-4"><RecordingForm topicId={topic.id} ct={ct} /></div>
        </details>
      </section>}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Practice questions</h2>
        <p className="text-sm text-slate-600">{ct.terms.learners[0].toUpperCase() + ct.terms.learners.slice(1)} only see approved questions. The model answer outline guides the first marking.</p>
        {questions.map((q) => <QuestionEditor key={q.id} topicId={topic.id} q={q} topics={allTopics} ct={ct} />)}
        <details className="rounded-xl border border-dashed border-slate-300 bg-white">
          <summary className="cursor-pointer px-5 py-3 font-medium text-indigo-700">+ Add a question</summary>
          <div className="border-t border-slate-100 px-5 py-4"><QuestionForm topicId={topic.id} ct={ct} /></div>
        </details>
      </section>

      <Card>
        <h2 className="font-semibold">{ct.sourcesLabel} ({authorities.length})</h2>
        <ul className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
          {authorities.map((a) => (
            <li key={a.id}>
              <span className={a.kind === "case" ? "italic" : "font-medium"}>{a.name}</span> <span className="text-slate-500">{a.citation}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

type TopicOption = { id: number; title: string };

function QuestionEditor({ topicId, q, topics, ct }: { topicId: number; q: Question; topics: TopicOption[]; ct: CourseType }) {
  return (
    <details className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <summary className="flex cursor-pointer items-center gap-3 px-5 py-3">
        <LevelBadge level={q.level} label={ct.levels[q.level]} />
        <span className="line-clamp-1 flex-1 text-sm">{q.prompt}</span>
        {q.paper_label && <span className="shrink-0 text-xs text-slate-500">{q.paper_label}</span>}
        <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs ${q.status === "approved" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
          {q.status === "approved" ? "Approved" : q.source === "ai" ? "Suggested draft" : "Draft"}
        </span>
      </summary>
      <div className="space-y-3 border-t border-slate-100 px-5 py-4">
        <QuestionForm topicId={topicId} q={q} topics={topics} ct={ct} />
        <form action={deleteQuestion}>
          <input type="hidden" name="topic_id" value={topicId} />
          <input type="hidden" name="question_id" value={q.id} />
          <button className="text-xs text-red-700 hover:underline">Delete question</button>
        </form>
      </div>
    </details>
  );
}

function QuestionForm({ topicId, q, topics, ct }: { topicId: number; q?: Question; topics?: TopicOption[]; ct: CourseType }) {
  return (
    <form action={saveQuestion} className="space-y-3">
      <input type="hidden" name="topic_id" value={topicId} />
      {q && <input type="hidden" name="question_id" value={q.id} />}
      <label className="block text-sm font-medium">
        Level
        <select name="level" defaultValue={q?.level ?? "scenario"} className={field}>
          <option value="recall">{ct.levels.recall}</option>
          <option value="scenario">{ct.levels.scenario}</option>
          <option value="exam">{ct.levels.exam}</option>
        </select>
      </label>
      <label className="block text-sm font-medium">Question<textarea name="prompt" defaultValue={q?.prompt} required rows={4} className={field} /></label>
      <label className="block text-sm font-medium">Model answer outline<textarea name="outline" defaultValue={q?.outline} required rows={8} className={field} /></label>
      {q && topics && topics.length > 1 && (
        <label className="block text-sm font-medium">
          Topic
          <select name="move_to_topic_id" defaultValue={topicId} className={field}>
            {topics.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </label>
      )}
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" name="status" value="approved" defaultChecked={q?.status === "approved"} /> Approved: {ct.terms.learners} can see it
      </label>
      <SubmitButton pending="Saving..." variant="secondary">{q ? "Save question" : "Add question"}</SubmitButton>
    </form>
  );
}

function RecordingForm({ topicId, r, ct }: { topicId: number; r?: Recording; ct: CourseType }) {
  return (
    <form action={saveRecording} className="space-y-3">
      <input type="hidden" name="topic_id" value={topicId} />
      {r && <input type="hidden" name="recording_id" value={r.id} />}
      <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
        <label className="block text-sm font-medium">Title<input name="title" defaultValue={r?.title} required placeholder="Class 3: arrest and detention" className={field} /></label>
        <label className="block text-sm font-medium">Class date<input name="recorded_on" type="date" defaultValue={r?.recorded_on ?? ""} className={field} /></label>
      </div>
      <label className="block text-sm font-medium">Recording link (Zoom, Google Drive, YouTube unlisted...)<input name="video_url" type="url" defaultValue={r?.video_url ?? ""} placeholder="https://" className={field} /></label>
      <label className="block text-sm font-medium">
        Transcript file <span className="font-normal text-slate-500">(.vtt, .srt or .txt; replaces the text below)</span>
        <input name="transcript_file" type="file" accept=".vtt,.srt,.txt,text/vtt,text/plain" className="mt-1 block text-sm font-normal" />
      </label>
      <label className="block text-sm font-medium">Transcript<textarea name="transcript" defaultValue={r?.transcript} rows={8} className={`${field} font-mono`} /></label>
      <div className="flex flex-wrap gap-6 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" name="include_in_ai" defaultChecked={r ? Boolean(r.include_in_ai) : true} /> Use for the study helper and marking</label>
        <label className="flex items-center gap-2"><input type="checkbox" name="status" value="published" defaultChecked={r?.status === "published"} /> Share with {ct.terms.learners}</label>
      </div>
      <SubmitButton pending="Saving..." variant="secondary">{r ? "Save recording" : "Add recording"}</SubmitButton>
    </form>
  );
}
