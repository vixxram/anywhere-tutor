import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, LevelBadge, Markdown, PageTitle } from "@/components/ui";
import { StudyHelper } from "./study-helper";
import { getTopic, getTopicNote, isKidMode, kidLessonExtras, lessonExtras, listMaterialsForStudent, studentDecks } from "@/lib/data";
import { KidLesson } from "@/components/kid";
import { kidStyle } from "@/components/kid-tiles";
import { KID_TEXT } from "@/content/homeschool";
import { LessonTimer } from "@/components/lesson-timer";
import { toggleTopicDone } from "@/app/actions";
import { AskCard } from "@/components/ask";
import { SubmitButton } from "@/components/submit-button";
import { saveTopicNote } from "@/app/actions";
import { Icon } from "@/components/icons";
import { formatWhen } from "@/lib/time";
import { MaterialList } from "@/components/materials";
import { askAllowed } from "@/lib/ask-photo";
import { WatchLesson } from "@/components/videos/lesson-player";
import { VideoCards } from "@/components/videos/list";
import { lessonKeyOf, lessonVideos } from "@/lib/videos";
import { VIDEO_TEXT } from "@/content/videos";
import { SaveOffline } from "@/components/offline/save-button";
import { requireUser } from "@/lib/auth";
import { canAccess } from "@/lib/scope";
import { courseType } from "@/content/course-types";
import { FEATURES_ON } from "@/content/features";

export default async function TopicPage({ params }: PageProps<"/student/topics/[id]">) {
  const { id } = await params;
  const user = await requireUser("student");
  if (!canAccess(user, { topicId: Number(id) })) notFound();
  const data = await getTopic(Number(id), { forTutor: false });
  if (!data) notFound();
  const ct = courseType(data.topic.course_type);
  const { topic, subtopics, authorities, questions, recordings } = data;
  const [materials, note, decks, extras] = await Promise.all([
    listMaterialsForStudent(user.id, { topicId: topic.id }),
    getTopicNote(user.id, topic.id),
    studentDecks(user.id),
    lessonExtras(user.id, topic.id),
  ]);
  const videos = await lessonVideos(user.id, { topicId: topic.id, key: lessonKeyOf(topic.id) });
  const slides = <WatchLesson title={topic.title} summary={topic.summary} sections={subtopics.map((x) => ({ title: x.title, body: x.body }))} />;
  const saveOffline = <SaveOffline user={user.id} learner={user.name.split(" ")[0]} keys={[`topic.${topic.id}`]} />;
  const homeSchool = ct.id === "homeschool";

  // Children who learn only at home get the lesson one step at a time.
  if (homeSchool && (await isKidMode(user.id))) {
    const kx = await kidLessonExtras(topic.id);
    const st = kidStyle(kx.subject);
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        <LessonTimer topicId={topic.id} />
        <Link href={`/student/subjects/${topic.course_id}`} className="text-sm font-bold text-ink-500 hover:text-ink-800">← {KID_TEXT.backToSubject}</Link>
        <section className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${st.gradient} p-6 text-white shadow-md`}>
          <span className="absolute -right-2 -top-4 text-[100px] leading-none opacity-25" aria-hidden>{st.emoji}</span>
          <p className="text-sm font-bold uppercase tracking-wider text-white/85">{st.emoji} {st.name}</p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">{topic.title}</h1>
          <p className="mt-1 text-white/90">{topic.summary}</p>
        </section>
        {slides}
        {videos.length > 0 && <VideoCards videos={videos} />}
        <KidLesson
          style={st}
          topicId={topic.id}
          sections={subtopics.map((x) => ({ title: x.title, body: x.body }))}
          quiz={kx.quizId ? { id: kx.quizId, questions: kx.questions } : null}
          cards={kx.cards}
          questionId={kx.questionId}
          done={extras.done}
        />
        {saveOffline}
        <Link href="/student/ask" className="flex items-center gap-3 rounded-3xl bg-gradient-to-r from-fuchsia-500 to-violet-600 p-4 text-white shadow-md hover:opacity-95">
          <span className="text-3xl" aria-hidden>💬</span>
          <span><span className="block font-extrabold">{KID_TEXT.askTitle}</span><span className="text-sm text-white/90">{KID_TEXT.askBlurb}</span></span>
        </Link>
      </div>
    );
  }
  const deck = decks.find((d) => d.topic_id === topic.id);
  return (
    <div className="space-y-8">
      <PageTitle
        eyebrow={topic.course}
        title={topic.title}
        back={{ href: "/student", label: data.topic.course_title }}
        actions={<Link href={`/student/scans/new?course=${topic.course_id}&topic=${topic.id}`} className="rounded-lg border border-ink-200 bg-white px-4 py-2 text-sm font-semibold text-ink-800 hover:bg-ink-50">Scan handwritten work</Link>}
      />
      <p className="-mt-4 max-w-3xl text-slate-600">{topic.summary}</p>
      <LessonTimer topicId={topic.id} />
      {saveOffline}

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="space-y-3">
          {slides}
          {videos.length > 0 && <><h2 className="pt-2 text-lg font-semibold">{VIDEO_TEXT.title}</h2><VideoCards videos={videos} /></>}
          <h2 className="pt-2 text-lg font-semibold">Notes</h2>
          {subtopics.map((s) => (
            <details key={s.id} className="group rounded-xl border border-slate-200 bg-white shadow-sm">
              <summary className="cursor-pointer list-none px-5 py-3 font-medium">
                <span className="mr-2 text-slate-400">{s.position}.</span>
                {s.title}
              </summary>
              <div className="border-t border-slate-100 px-5 py-4 text-sm">
                <Markdown>{s.body}</Markdown>
              </div>
            </details>
          ))}

          {materials.length > 0 && (
            <>
              <h2 className="pt-4 text-lg font-semibold">Materials</h2>
              <Card className="py-1"><MaterialList materials={materials} /></Card>
            </>
          )}

          {FEATURES_ON.recordings && recordings.length > 0 && (
            <>
              <h2 className="pt-4 text-lg font-semibold">Class recordings</h2>
              {recordings.map((r) => (
                <details key={r.id} className="rounded-xl border border-slate-200 bg-white shadow-sm">
                  <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-3">
                    <span className="flex-1 font-medium">{r.title}</span>
                    {r.recorded_on && <span className="text-xs text-slate-500">{r.recorded_on}</span>}
                    {r.video_url && (
                      <a href={r.video_url} target="_blank" rel="noopener noreferrer" className="text-sm text-indigo-700 underline">
                        Watch
                      </a>
                    )}
                  </summary>
                  {r.transcript && (
                    <div className="max-h-96 overflow-y-auto whitespace-pre-wrap border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-700">{r.transcript}</div>
                  )}
                </details>
              ))}
            </>
          )}

          {homeSchool && (
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {extras.quizzes.map((q) => (
                <Link key={q.id} href={`/student/quizzes/${q.id}`} className="inline-flex items-center gap-2 rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">
                  <Icon name="bolt" className="h-4 w-4" />Take the quick quiz
                </Link>
              ))}
              <form action={toggleTopicDone}>
                <input type="hidden" name="topic_id" value={topic.id} />
                <input type="hidden" name="done" value={extras.done ? "0" : "1"} />
                <SubmitButton pending="Saving..." variant="secondary">{extras.done ? "Finished ✓ (undo)" : "I've finished this lesson"}</SubmitButton>
              </form>
            </div>
          )}

          <h2 className="pt-4 text-lg font-semibold">{homeSchool ? "Written question" : "Practice questions"}</h2>
          {questions.map((q) => (
            <Link key={q.id} href={`/student/questions/${q.id}`} className="block">
              <Card className="hover:border-indigo-300">
                <LevelBadge level={q.level} label={ct.levels[q.level]} />
                <p className="mt-2 text-sm">{q.prompt}</p>
              </Card>
            </Link>
          ))}
        </div>

        <aside className="space-y-6">
          {deck && (
            <Link href={`/student/cards/study?deck=${deck.key}`} className="block">
              <Card className="flex items-center gap-3 hover:border-brand-200">
                <span className="rounded-lg bg-brand-50 p-2 text-brand-700"><Icon name="cards" className="h-5 w-5" /></span>
                <span className="flex-1 text-sm">
                  <span className="block font-semibold">Flashcards</span>
                  <span className="text-ink-500">{deck.total} cards · {deck.due + deck.fresh > 0 ? `${deck.due + deck.fresh} to study now` : "all done for today"}</span>
                </span>
                <Icon name="arrow" className="h-4 w-4 text-ink-400" />
              </Card>
            </Link>
          )}
          <Card>
            <h2 id="my-notes" className="scroll-mt-24 font-semibold">My notes</h2>
            <p className="mt-1 text-xs text-ink-500">Private: only you can see these.</p>
            <form action={saveTopicNote} className="mt-3 space-y-2">
              <input type="hidden" name="topic_id" value={topic.id} />
              <textarea name="body" rows={6} maxLength={50000} defaultValue={note?.body ?? ""} placeholder="Key points, things to ask your tutor, memory tricks…" className="w-full rounded-lg border border-ink-200 p-2 text-sm" />
              <div className="flex items-center gap-3">
                <SubmitButton pending="Saving..." variant="secondary">Save notes</SubmitButton>
                {note && <span className="text-xs text-ink-400">Saved {formatWhen(`${note.updated_at.replace(" ", "T")}Z`)}</span>}
              </div>
            </form>
          </Card>
          {homeSchool ? <AskCard compact {...askAllowed(user.id)} ideas={[KID_TEXT.ideaFor(topic.title), ...KID_TEXT.ideaExtra]} /> : <StudyHelper topicId={topic.id} tutorWord={ct.terms.tutor} />}
          <Card>
            <h2 className="font-semibold">{ct.sourcesLabel} ({authorities.length})</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {authorities.map((a) => (
                <li key={a.id}>
                  <span className={a.kind === "case" ? "italic" : "font-medium"}>{a.name}</span>{" "}
                  <span className="text-slate-500">{a.citation}</span>
                </li>
              ))}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}
