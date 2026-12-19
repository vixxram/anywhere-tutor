import { Card, PageTitle } from "@/components/ui";
import { Conversation, ConversationList } from "@/components/messages";
import { conversationMessages, conversationsFor, messageRecipients, markConversationRead } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { canUseConversation, courseIdsFor } from "@/lib/scope";
import { MESSAGES_TEXT } from "@/content/family";

export const metadata = { title: "Messages" };

export default async function TutorMessages({ searchParams }: PageProps<"/tutor/messages">) {
  const user = await requireUser("tutor");
  const courseIds = courseIdsFor(user);
  const sp = await searchParams;
  // "to" comes from the start-a-conversation picker as course-student.
  const [toCourse, toStudent] = String(sp.to ?? "").split("-").map(Number);
  const courseId = Number(sp.course) || toCourse;
  const studentId = Number(sp.student) || toStudent;

  if (courseId && studentId && canUseConversation(user, courseId, studentId)) {
    const [messages, learners] = await Promise.all([conversationMessages(courseId, studentId), messageRecipients([courseId])]);
    markConversationRead(user.id, courseId, studentId);
    const who = learners.find((l) => l.student_id === studentId);
    return (
      <div className="space-y-6">
        <PageTitle title={who?.student_name ?? "Conversation"} eyebrow={who?.course_title} back={{ href: "/tutor/messages", label: "All conversations" }} />
        <p className="-mt-4 max-w-3xl text-sm text-ink-500">{MESSAGES_TEXT.tutorIntro}</p>
        <Conversation me={user.id} courseId={courseId} studentId={studentId} messages={messages} />
      </div>
    );
  }

  const [list, learners] = await Promise.all([conversationsFor(user, courseIds), messageRecipients(courseIds)]);
  return (
    <div className="space-y-6">
      <PageTitle eyebrow="Tutor" title="Messages" />
      <p className="-mt-4 max-w-3xl text-sm text-ink-500">{MESSAGES_TEXT.tutorIntro}</p>
      {list.length === 0 ? (
        <p className="text-sm text-ink-500">{MESSAGES_TEXT.tutorEmpty}</p>
      ) : (
        <ConversationList items={list} href={(c) => `/tutor/messages?course=${c.course_id}&student=${c.student_id}`} showStudent />
      )}
      {learners.length > 0 && (
        <Card>
          <form className="flex flex-wrap items-end gap-3">
            <label className="min-w-0 flex-1 text-sm font-medium">Write to a learner
              <select name="to" required defaultValue="" className="mt-1 w-full rounded-lg border border-ink-200 p-2 text-sm font-normal">
                <option value="" disabled>Choose…</option>
                {learners.map((l) => (
                  <option key={`${l.course_id}-${l.student_id}`} value={`${l.course_id}-${l.student_id}`}>{l.student_name} · {l.course_title}</option>
                ))}
              </select>
            </label>
            <button className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800">Open</button>
          </form>
        </Card>
      )}
    </div>
  );
}
