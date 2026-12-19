import { PageTitle } from "@/components/ui";
import { Conversation, ConversationList } from "@/components/messages";
import { conversationMessages, conversationsFor, markConversationRead } from "@/lib/data";
import { requireUser } from "@/lib/auth";
import { canUseConversation } from "@/lib/scope";
import { MESSAGES_TEXT } from "@/content/family";

export const metadata = { title: "Messages" };

export default async function ParentMessages({ searchParams }: PageProps<"/parent/messages">) {
  const user = await requireUser("parent");
  const list = await conversationsFor(user);
  const sp = await searchParams;
  const open = list.find((c) => c.course_id === Number(sp.course) && c.student_id === Number(sp.child)) ?? (list.length === 1 ? list[0] : undefined);

  if (open && canUseConversation(user, open.course_id, open.student_id)) {
    const messages = await conversationMessages(open.course_id, open.student_id);
    markConversationRead(user.id, open.course_id, open.student_id);
    return (
      <div className="space-y-6">
        <PageTitle title={`Messages about ${open.student_name}`} eyebrow={open.course_title} back={list.length > 1 ? { href: "/parent/messages", label: "All conversations" } : undefined} />
        <p className="-mt-4 max-w-3xl text-sm text-ink-500">{MESSAGES_TEXT.parentIntro}</p>
        <Conversation me={user.id} courseId={open.course_id} studentId={open.student_id} messages={messages} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageTitle title="Messages" />
      <p className="-mt-4 max-w-3xl text-sm text-ink-500">{MESSAGES_TEXT.parentIntro}</p>
      {list.length === 0 ? (
        <p className="text-sm text-ink-500">Once your child is linked and in a course, you can write to their tutor here.</p>
      ) : (
        <ConversationList items={list} href={(c) => `/parent/messages?child=${c.student_id}&course=${c.course_id}`} showStudent />
      )}
    </div>
  );
}
