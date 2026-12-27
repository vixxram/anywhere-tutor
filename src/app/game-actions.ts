"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { assertAccess } from "@/lib/scope";
import { choice, errorText, intField, optionalInt, textField } from "@/lib/form";
import { joinGame, openGame, openGamesFor } from "@/lib/games";
import { learnersOf, notify } from "@/lib/notify";
import { GAME_SECONDS, GAME_TEXT } from "@/content/games";
import { FEATURE_MESSAGES } from "@/content/feature-messages";
import type { ActionState } from "@/components/action-form";

export async function startGame(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("tutor");
  let id: number;
  try {
    const quizId = intField(fd, "quiz_id");
    assertAccess(user, { quizId });
    const courseId = (getDb().prepare("SELECT course_id FROM quizzes WHERE id = ?").get(quizId) as { course_id: number }).course_id;
    const classroomId = optionalInt(fd, "classroom_id");
    if (classroomId && !getDb().prepare("SELECT 1 FROM classrooms WHERE id = ? AND course_id = ?").get(classroomId, courseId)) throw new Error("Choose a classroom of this course");
    const seconds = Number(choice(fd, "seconds", GAME_SECONDS.map(String)));
    id = openGame({ courseId, classroomId, quizId, hostId: user.id, seconds });
    const title = (getDb().prepare("SELECT title FROM games WHERE id = ?").get(id) as { title: string }).title;
    notify(learnersOf(courseId, classroomId), { kind: "game", ...FEATURE_MESSAGES.gameStarting(title), url: `/student/games/${id}`, key: `game:${id}` });
  } catch (e) {
    return { error: errorText(e) };
  }
  redirect(`/tutor/games/${id}`);
}

export async function joinByCode(_: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser("student");
  let id: number | undefined;
  try {
    const code = textField(fd, "code", 12, GAME_TEXT.codeLabel).toUpperCase().replace(/[^A-Z]/g, "");
    id = (await openGamesFor(user)).find((g) => g.code === code)?.id;
    if (!id || !(await joinGame(user, id))) return { error: GAME_TEXT.badCode };
  } catch (e) {
    return { error: errorText(e) };
  }
  redirect(`/student/games/${id}`);
}

export async function setLeague(fd: FormData) {
  const user = await requireUser("tutor");
  const classroomId = intField(fd, "classroom_id");
  assertAccess(user, { classroomId });
  getDb().prepare("UPDATE classrooms SET league = ? WHERE id = ?").run(fd.get("on") ? 1 : 0, classroomId);
  revalidatePath("/tutor/games");
}
