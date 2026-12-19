import Link from "next/link";
import { Card } from "./ui";
import { SubmitButton } from "./submit-button";
import { sendMessage } from "@/app/actions";
import type { ConversationSummary, MessageRow } from "@/lib/data";
import { ROLE_LABEL } from "@/content/navigation";
import { MESSAGES_TEXT } from "@/content/family";
import { formatWhen } from "@/lib/time";

/** SQLite datetime('now') is UTC without a zone mark. */
const asUtc = (sqlTime: string) => (sqlTime.includes("T") ? sqlTime : `${sqlTime.replace(" ", "T")}Z`);

/** One private conversation: the messages, then a box to write the next one. */
export function Conversation({ me, courseId, studentId, messages, empty = MESSAGES_TEXT.empty }: {
  me: number; courseId: number; studentId: number; messages: MessageRow[]; empty?: string;
}) {
  return (
    <Card className="p-0">
      <ol className="max-h-[60vh] space-y-3 overflow-y-auto px-5 py-5">
        {messages.length === 0 && <li className="text-sm text-ink-500">{empty}</li>}
        {messages.map((m, i) => {
          const mine = m.sender_id === me;
          return (
            <li key={m.id} id={i === messages.length - 1 ? "latest" : undefined} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
              <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${mine ? "bg-brand-700 text-white" : "bg-ink-50 text-ink-900"}`}>
                <p className={`text-xs ${mine ? "text-white/80" : "text-ink-500"}`}>
                  {mine ? "You" : `${m.sender_name ?? "Former member"}${m.sender_role ? ` · ${ROLE_LABEL[m.sender_role] ?? m.sender_role}` : ""}`} · {formatWhen(asUtc(m.created_at))}
                </p>
                <p className="mt-0.5 whitespace-pre-wrap break-words">{m.body}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <form action={sendMessage} className="flex flex-wrap items-end gap-3 border-t border-ink-100 px-5 py-4">
        <input type="hidden" name="course_id" value={courseId} />
        <input type="hidden" name="student_id" value={studentId} />
        <label className="min-w-0 flex-1">
          <span className="sr-only">Message</span>
          <textarea name="body" required maxLength={5000} rows={2} placeholder={MESSAGES_TEXT.placeholder} className="w-full rounded-lg border border-ink-200 p-2.5 text-sm" />
        </label>
        <SubmitButton pending="Sending...">{MESSAGES_TEXT.send}</SubmitButton>
      </form>
    </Card>
  );
}

/** A list of conversations, each linking to its page. */
export function ConversationList({ items, href, showStudent }: { items: ConversationSummary[]; href: (c: ConversationSummary) => string; showStudent: boolean }) {
  return (
    <Card className="divide-y divide-ink-100 p-0">
      {items.map((c) => (
        <Link key={`${c.course_id}:${c.student_id}`} href={href(c)} className="flex items-center gap-4 px-5 py-3 hover:bg-ink-50">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">{showStudent ? `${c.student_name} · ${c.course_title}` : c.course_title}</p>
            <p className="line-clamp-1 text-sm text-ink-500">{c.last_body ?? "No messages yet"}</p>
          </div>
          {c.last_at && <span className="hidden text-xs text-ink-400 sm:block">{formatWhen(asUtc(c.last_at))}</span>}
          {c.unread > 0 && <span className="rounded-full bg-sun-500 px-2 py-0.5 text-xs font-bold text-white">{c.unread}</span>}
          <span className="text-ink-300">›</span>
        </Link>
      ))}
    </Card>
  );
}
