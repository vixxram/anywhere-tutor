import { Card } from "./ui";
import { SubmitButton } from "./submit-button";
import { moderatePost, postToBoard } from "@/app/actions";
import type { BoardPost } from "@/lib/data";
import type { User } from "@/lib/auth";
import { formatWhen } from "@/lib/time";

type Thread = BoardPost & { replies: BoardPost[] };
const when = (sqlTime: string) => formatWhen(sqlTime.replace(" ", "T") + "Z");

/** The class noticeboard, for learners and staff. Staff posts are notices; learner posts are questions. */
export function Board({ user, courseId, posts, classrooms, tutorWord }: {
  user: Pick<User, "id" | "role">;
  courseId: number;
  posts: Thread[];
  classrooms: { id: number; name: string }[];
  tutorWord: string;
}) {
  const staff = user.role !== "student";
  return (
    <div className="space-y-4">
      <Card>
        <form action={postToBoard} className="space-y-3">
          <input type="hidden" name="course_id" value={courseId} />
          <label className="block text-sm font-medium">
            {staff ? "Post a notice" : `Ask a question`}
            <textarea name="body" required rows={3} maxLength={5000} placeholder={staff ? "e.g. No class on Thursday; we meet on Friday instead." : `Your question for your ${tutorWord}. Classmates can see it too.`} className="mt-1 w-full rounded-lg border border-slate-300 p-2 text-sm font-normal" />
          </label>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            {classrooms.length > 0 && (
              <select name="classroom_id" className="rounded-lg border border-slate-300 p-2 text-sm" aria-label="Who can see it">
                <option value="">Whole course</option>
                {classrooms.map((r) => <option key={r.id} value={r.id}>{r.name} only</option>)}
              </select>
            )}
            {staff && <label className="flex items-center gap-1"><input type="checkbox" name="pinned" /> Pin to the top</label>}
            <SubmitButton pending="Posting...">{staff ? "Post notice" : "Post question"}</SubmitButton>
          </div>
        </form>
      </Card>

      {posts.length === 0 && <p className="text-sm text-slate-500">Nothing here yet.</p>}
      {posts.map((p) => {
        const answered = p.replies.some((r) => r.author_role !== "student");
        return (
          <Card key={p.id} className={p.pinned ? "border-fuchsia-200 bg-fuchsia-50/40" : ""}>
            <div id={`post-${p.id}`} className="scroll-mt-24">
              <PostHead p={p} />
              <p className="mt-2 whitespace-pre-wrap text-sm">{p.body}</p>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
                {p.kind === "question" && (answered
                  ? <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-800">Answered by your {tutorWord}</span>
                  : <span className="rounded-full bg-amber-100 px-2 py-0.5 text-amber-800">Waiting for an answer</span>)}
                <Moderate user={user} p={p} />
              </div>
            </div>
            {p.replies.length > 0 && (
              <div className="mt-3 space-y-3 border-l-2 border-slate-200 pl-4">
                {p.replies.map((r) => (
                  <div key={r.id}>
                    <PostHead p={r} />
                    <p className="mt-1 whitespace-pre-wrap text-sm">{r.body}</p>
                    <div className="mt-1 text-xs"><Moderate user={user} p={r} /></div>
                  </div>
                ))}
              </div>
            )}
            <form action={postToBoard} className="mt-3 flex gap-2">
              <input type="hidden" name="parent_id" value={p.id} />
              <input name="body" required maxLength={5000} placeholder="Write a reply" className="flex-1 rounded-lg border border-slate-300 p-2 text-sm" />
              <SubmitButton pending="..." variant="secondary">Reply</SubmitButton>
            </form>
          </Card>
        );
      })}
    </div>
  );
}

function PostHead({ p }: { p: BoardPost }) {
  const staff = p.author_role !== "student";
  return (
    <p className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
      <span className={`font-semibold ${staff ? "text-indigo-700" : "text-slate-800"}`}>{p.author}</span>
      {staff && <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-indigo-800">Tutor</span>}
      {p.pinned ? <span className="rounded-full bg-fuchsia-100 px-2 py-0.5 text-fuchsia-800">Pinned</span> : null}
      {p.classroom_name && <span>· {p.classroom_name} only</span>}
      <span>· {when(p.created_at)}</span>
    </p>
  );
}

function Moderate({ user, p }: { user: Pick<User, "id" | "role">; p: BoardPost }) {
  const staff = user.role !== "student";
  if (!staff && p.user_id !== user.id) return null;
  return (
    <form action={moderatePost} className="inline-flex gap-3">
      <input type="hidden" name="post_id" value={p.id} />
      {staff && !p.parent_id && <button name="action" value={p.pinned ? "unpin" : "pin"} className="text-slate-500 underline">{p.pinned ? "Unpin" : "Pin"}</button>}
      <button name="action" value="delete" className="text-red-700 underline">Delete</button>
    </form>
  );
}
