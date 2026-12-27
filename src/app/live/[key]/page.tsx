import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { LiveRoom } from "@/components/room/room";
import { Refresh } from "@/components/refresh";
import { ROOM_TEXT as T } from "@/content/room";
import { aiConfigured } from "@/lib/ai";
import { currentUser, missingConsents } from "@/lib/auth";
import { listTopics } from "@/lib/data";
import { getRoom, iceServers, liveRow, markPresent, openRoom, roleIn, stateOf } from "@/lib/rooms";
import { formatWhen, nowMs } from "@/lib/time";

export const metadata = { title: T.title };

export default async function LivePage({ params }: PageProps<"/live/[key]">) {
  await connection();
  const user = await currentUser();
  if (!user) redirect("/login");
  if (missingConsents(user.id).length) redirect("/consent");
  const room = getRoom((await params).key);
  const role = room && roleIn(user, room);
  if (!room || !role || room.cancelled) notFound();
  const tutor = role === "tutor";
  const back = tutor ? (room.sessionId ? `/tutor/classrooms/${room.classroomId}` : `/tutor/bookings/${room.bookingId}`) : room.sessionId ? "/student/classes" : "/student/book";
  const ends = Date.parse(room.startsAt) + room.minutes * 60_000;
  // A class can be opened from an hour before until three hours after; later its page shows what is left of it.
  const near = nowMs() > Date.parse(room.startsAt) - 60 * 60_000 && nowMs() < ends + 3 * 60 * 60_000;
  if (tutor && near) await openRoom(room);
  const live = liveRow(room.key);
  if (!live?.open) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-900 p-6 text-center text-white">
        {!live && !tutor && <Refresh seconds={5} />}
        <h1 className="text-2xl font-bold">{live ? T.over : T.before}</h1>
        <p className="mt-2 max-w-sm text-white/80">{room.title} · {formatWhen(room.startsAt)}</p>
        <p className="mt-2 max-w-sm text-white/80">{live ? T.overHelp : tutor ? "You can open it from one hour before it starts." : T.beforeHelp}</p>
        <Link href={back} className="mt-6 rounded-xl bg-white px-5 py-3 font-semibold text-ink-900">{T.back}</Link>
      </div>
    );
  }
  if (!tutor) markPresent(room, user.id);
  const topics = tutor && room.courseId ? await listTopics({ forTutor: true, courseIds: [room.courseId] }) : [];
  return (
    <LiveRoom
      roomKey={room.key} title={room.title} me={user.id} tutor={tutor} first={stateOf(room.key)} ice={await iceServers()} meetingUrl={room.meetingUrl} back={back} endsAt={ends}
      topics={topics.map((t) => ({ id: t.id, title: t.title }))} canSaveBoard={Boolean(room.classroomId)} canRecord={Boolean(room.courseId)} canDraft={aiConfigured() && topics.length > 0}
    />
  );
}
