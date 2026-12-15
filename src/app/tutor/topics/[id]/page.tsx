import { notFound } from "next/navigation";
import { Card, LevelBadge, PageTitle } from "@/components/ui";
import { SubmitButton } from "@/components/submit-button";
import { deleteQuestion, deleteRecording, saveQuestion, saveRecording, setTopicStatus, updateSubtopic, updateTopic } from "@/app/actions";
import { getTopic, listTopics } from "@/lib/data";
import type { Question, Recording } from "@/lib/types";

const field = "mt-1 w-full rounded-lg border border-stone-300 p-2 text-sm font-normal";

export default async function TutorTopic({ params }: PageProps<"/tutor/topics/[id]">) {
  const { id } = await params;
  const [data, allTopics] = await Promise.all([getTopic(Number(id), { forTutor: true }), listTopics({ forTutor: true })]);
  if (!data) notFound();
  const { topic, subtopics, authorities, questions, recordings } = data;
  const approved = questions.filter((q) => q.status === "approved").length;
  const published = topic.status === "published";

  return (
    <div className="space-y-8">
      <PageTitle eyebrow={topic.course} title={topic.title} back={{ href: "/tutor/topics", label: "Course content" }} />

      <Card className="flex flex-wrap items-center gap-4">
        <div className="flex-1 text-sm">
          <p className="font-medium">{published ? "Published: students can see this topic." : "Draft: students cannot see this topic yet."}</p>
          <p className="text-stone-600">{subtopics.length} sections · {authorities.length} authorities · {approved} of {questions.length} questions approved</p>
        </div>
        <form action={setTopicStatus}>
          <input type="hidden" name="topic_id" value={topic.id} />
          <input type="hidden" name="status" value={published ? "draft" : "published"} />
          <SubmitButton pending="Saving..." variant={published ? "secondary" : "primary"}>{published ? "Unpublish" : "Publish topic"}</SubmitButton>
        </form>
      </Card>

      <Card>
        <h2 className="mb-3 font-semibold">Topic details</h2>
        <form action={updateTopic} className="space-y-3">
          <input type="hidden" name="topic_id" value={topic.id} />
          <label className="block text-sm font-medium">Title<input name="title" defaultValue={topic.title} required className={field} /></label>
          <label className="block text-sm font-medium">Subject<input name="course" defaultValue={topic.course} required className={field} /></label>
          <label className="block text-sm font-medium">Summary<textarea name="summary" defaultValue={topic.summary} required rows={3} className={field} /></label>
          <SubmitButton pending="Saving..." variant="secondary">Save details</SubmitButton>
        </form>
      </Card>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Notes ({subtopics.length} sections)</h2>
        <p className="text-sm text-stone-600">Check each section against your PDF. The AI study helper and marking use exactly this text.</p>
        {subtopics.map((s) => (
          <details key={s.id} className="rounded-xl border border-stone-200 bg-white shadow-sm">
            <summary className="cursor-pointer px-5 py-3 font-medium"><span className="mr-2 text-stone-400">{s.position}.</span>{s.title}</summary>
            <form action={updateSubtopic} className="space-y-3 border-t border-stone-100 px-5 py-4">
              <input type="hidden" name="topic_id" value={topic.id} />
              <input type="hidden" name="subtopic_id" value={s.id} />
              <label className="block text-sm font-medium">Section title<input name="title" defaultValue={s.title} required className={field} /></label>
              <label className="block text-sm font-medium">Notes (Markdown)<textarea name="body" defaultValue={s.body} required rows={14} className={`${field} font-mono`} /></label>
              <SubmitButton pending="Saving..." variant="secondary">Save section</SubmitButton>
            </form>
          </details>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Class recordings ({recordings.length})</h2>
        <p className="text-sm text-stone-600">
          Link the Zoom recording and add its transcript (upload Zoom&apos;s .vtt file, or paste text). With &quot;Use for AI&quot; ticked, the study helper and marking also draw on what you said in class.
        </p>
        {recordings.map((r) => (
          <details key={r.id} className="rounded-xl border border-stone-200 bg-white shadow-sm">
            <summary className="flex cursor-pointer items-center gap-3 px-5 py-3">
              <span className="flex-1 text-sm font-medium">{r.title}</span>
              <span className="text-xs text-stone-500">{r.recorded_on ?? ""}</span>
              <span className="text-xs text-stone-500">{r.transcript ? `${Math.round(r.transcript.length / 1000)}k chars` : "no transcript"}</span>
              <span className={`rounded-full px-2 py-0.5 text-xs ${r.status === "published" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                {r.status === "published" ? "Shared" : "Draft"}
              </span>
            </summary>
            <div className="space-y-3 border-t border-stone-100 px-5 py-4">
              <RecordingForm topicId={topic.id} r={r} />
              <form action={deleteRecording}>
                <input type="hidden" name="topic_id" value={topic.id} />
                <input type="hidden" name="recording_id" value={r.id} />
                <button className="text-xs text-red-700 hover:underline">Delete recording</button>
              </form>
            </div>
          </details>
        ))}
        <details className="rounded-xl border border-dashed border-stone-300 bg-white">
          <summary className="cursor-pointer px-5 py-3 font-medium text-indigo-700">+ Add a class recording</summary>
          <div className="border-t border-stone-100 px-5 py-4"><RecordingForm topicId={topic.id} /></div>
        </details>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Practice questions</h2>
        <p className="text-sm text-stone-600">Students only see approved questions. The model answer outline guides the AI marking.</p>
        {questions.map((q) => <QuestionEditor key={q.id} topicId={topic.id} q={q} topics={allTopics} />)}
        <details className="rounded-xl border border-dashed border-stone-300 bg-white">
          <summary className="cursor-pointer px-5 py-3 font-medium text-indigo-700">+ Add a question</summary>
          <div className="border-t border-stone-100 px-5 py-4"><QuestionForm topicId={topic.id} /></div>
        </details>
      </section>

      <Card>
        <h2 className="font-semibold">Authorities ({authorities.length})</h2>
        <ul className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
          {authorities.map((a) => (
            <li key={a.id}>
              <span className={a.kind === "case" ? "italic" : "font-medium"}>{a.name}</span> <span className="text-stone-500">{a.citation}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

type TopicOption = { id: number; title: string };

function QuestionEditor({ topicId, q, topics }: { topicId: number; q: Question; topics: TopicOption[] }) {
  return (
    <details className="rounded-xl border border-stone-200 bg-white shadow-sm">
      <summary className="flex cursor-pointer items-center gap-3 px-5 py-3">
        <LevelBadge level={q.level} />
        <span className="line-clamp-1 flex-1 text-sm">{q.prompt}</span>
        {q.paper_label && <span className="shrink-0 text-xs text-stone-500">{q.paper_label}</span>}
        <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs ${q.status === "approved" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
          {q.status === "approved" ? "Approved" : q.source === "ai" ? "AI draft" : "Draft"}
        </span>
      </summary>
      <div className="space-y-3 border-t border-stone-100 px-5 py-4">
        <QuestionForm topicId={topicId} q={q} topics={topics} />
        <form action={deleteQuestion}>
          <input type="hidden" name="topic_id" value={topicId} />
          <input type="hidden" name="question_id" value={q.id} />
          <button className="text-xs text-red-700 hover:underline">Delete question</button>
        </form>
      </div>
    </details>
  );
}

function QuestionForm({ topicId, q, topics }: { topicId: number; q?: Question; topics?: TopicOption[] }) {
  return (
    <form action={saveQuestion} className="space-y-3">
      <input type="hidden" name="topic_id" value={topicId} />
      {q && <input type="hidden" name="question_id" value={q.id} />}
      <label className="block text-sm font-medium">
        Level
        <select name="level" defaultValue={q?.level ?? "scenario"} className={field}>
          <option value="recall">Recall</option>
          <option value="scenario">Scenario</option>
          <option value="exam">Exam-style</option>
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
        <input type="checkbox" name="status" value="approved" defaultChecked={q?.status === "approved"} /> Approved: students can see it
      </label>
      <SubmitButton pending="Saving..." variant="secondary">{q ? "Save question" : "Add question"}</SubmitButton>
    </form>
  );
}

function RecordingForm({ topicId, r }: { topicId: number; r?: Recording }) {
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
        Transcript file <span className="font-normal text-stone-500">(.vtt, .srt or .txt; replaces the text below)</span>
        <input name="transcript_file" type="file" accept=".vtt,.srt,.txt,text/vtt,text/plain" className="mt-1 block text-sm font-normal" />
      </label>
      <label className="block text-sm font-medium">Transcript<textarea name="transcript" defaultValue={r?.transcript} rows={8} className={`${field} font-mono`} /></label>
      <div className="flex flex-wrap gap-6 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" name="include_in_ai" defaultChecked={r ? Boolean(r.include_in_ai) : true} /> Use for AI (study helper and marking)</label>
        <label className="flex items-center gap-2"><input type="checkbox" name="status" value="published" defaultChecked={r?.status === "published"} /> Share with students</label>
      </div>
      <SubmitButton pending="Saving..." variant="secondary">{r ? "Save recording" : "Add recording"}</SubmitButton>
    </form>
  );
}
