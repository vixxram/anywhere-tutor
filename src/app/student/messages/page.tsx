import { PageTitle } from "@/components/ui";
import { Conversation, ConversationList } from "@/components/messages";
import { conversationMessages, conversationsFor, markConversationRead } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { canUseConversation } from "@/lib/scope";
import { MESSAGES_TEXT } from "@/content/family";

export const metadata = { title: "Messages" };

export default async function StudentMessages({ searchParams }: PageProps<"/student/messages">) {
  const user = await requireUser("student");
  const list = await conversationsFor(user);
  const asked = Number((await searchParams).course);
  // With one course there is nothing to choose: open its conversation straight away.
  const open = list.find((c) => c.course_id === asked) ?? (list.length === 1 ? list[0] : undefined);

  if (open && canUseConversation(user, open.course_id, user.id)) {
    const messages = await conversationMessages(open.course_id, user.id);
    markConversationRead(user.id, open.course_id, user.id);
    return (
      <div className="space-y-6">
        <PageTitle title="Messages" eyebrow={open.course_title} back={list.length > 1 ? { href: "/student/messages", label: "All conversations" } : undefined} />
        <p className="-mt-4 max-w-3xl text-sm text-ink-500">{MESSAGES_TEXT.studentIntro}</p>
        <Conversation me={user.id} courseId={open.course_id} studentId={user.id} messages={messages} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageTitle title="Messages" />
      <p className="-mt-4 max-w-3xl text-sm text-ink-500">{MESSAGES_TEXT.studentIntro}</p>
      {list.length === 0 ? (
        <p className="text-sm text-ink-500">Join a course first, then you can write to your tutor here.</p>
      ) : (
        <ConversationList items={list} href={(c) => `/student/messages?course=${c.course_id}`} showStudent={false} />
      )}
    </div>
  );
}
