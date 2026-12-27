import "server-only";
import { connection } from "next/server";
import { getDb } from "./db";
import { bump } from "./live";
import { courseIdsFor } from "./scope";
import { mondayOf } from "./learning";
import { localToday, localToUtc } from "./time";
import type { User } from "./auth";
import { gamePoints, randomNickname, type GameQuestion, type GameView, type Standing } from "@/content/games";

// Live games: the tutor's screen leads, phones follow. The server keeps the clock and marks.

type Game = {
  id: number; course_id: number; classroom_id: number | null; quiz_id: number | null; title: string; questions: string; host_id: number; code: string;
  seconds: number; status: GameView["status"]; q_index: number; opens_at: number | null; closes_at: number | null; version: number; created_at: string; ended_at: string | null;
};
type Player = { id: number; user_id: number; nickname: string; score: number; streak: number; removed: number };

const READ_MS = 3000; // time to read the question before the answers open
const GRACE_MS = 700; // for slow phone connections
export const channel = (id: number) => `game:${id}`;

export const getGame = (id: number) => getDb().prepare("SELECT * FROM games WHERE id = ?").get(id) as Game | undefined;
export const isHost = (user: Pick<User, "id" | "role">, g: Game) => g.host_id === user.id || user.role === "owner";
const questionsOf = (g: Game) => JSON.parse(g.questions) as GameQuestion[];
const playersOf = (id: number) => getDb().prepare("SELECT id, user_id, nickname, score, streak, removed FROM game_players WHERE game_id = ? AND removed = 0 ORDER BY score DESC, id").all(id) as Player[];
const answeredCount = (g: Game) => (getDb().prepare("SELECT COUNT(*) AS n FROM game_answers a JOIN game_players p ON p.id = a.player_id WHERE a.game_id = ? AND a.q_index = ? AND p.removed = 0").get(g.id, g.q_index) as { n: number }).n;

function change(id: number, set: string, ...values: (string | number | null)[]) {
  getDb().prepare(`UPDATE games SET ${set}, version = version + 1 WHERE id = ?`).run(...values, id);
  bump(channel(id));
}

/** Close the question when its time is up or everyone has answered. */
export function tick(id: number): Game | undefined {
  const g = getGame(id);
  if (!g || g.status !== "question") return g;
  const late = Date.now() > (g.closes_at ?? 0) + GRACE_MS;
  const n = playersOf(id).length;
  if (late || (n > 0 && answeredCount(g) >= n)) {
    // A missed question ends a run.
    getDb().prepare("UPDATE game_players SET streak = 0 WHERE game_id = ? AND id NOT IN (SELECT player_id FROM game_answers WHERE game_id = ? AND q_index = ?)").run(id, id, g.q_index);
    change(id, "status = 'reveal'");
    return getGame(id);
  }
  return g;
}

/** Changes only when this viewer has something new to see. */
export function versionFor(g: Game, host: boolean): string {
  if (!host) return String(g.version);
  const n = (getDb().prepare("SELECT COUNT(*) AS n FROM game_players WHERE game_id = ? AND removed = 0").get(g.id) as { n: number }).n;
  return `${g.version}.${n}.${g.status === "question" ? answeredCount(g) : 0}`;
}

function standings(players: Player[]): Standing[] {
  return players.map((p) => ({ id: p.id, nickname: p.nickname, score: p.score, place: 1 + players.filter((o) => o.score > p.score).length }));
}

export function viewFor(user: Pick<User, "id" | "role">, id: number): GameView | null {
  const g = tick(id);
  if (!g) return null;
  const d = getDb();
  const host = isHost(user, g);
  const mine = host ? undefined : (d.prepare("SELECT id, user_id, nickname, score, streak, removed FROM game_players WHERE game_id = ? AND user_id = ?").get(id, user.id) as Player | undefined);
  if (!host && !mine) return null;
  const qs = questionsOf(g);
  const q = qs[g.q_index];
  const now = Date.now();
  const players = playersOf(id);
  const table = standings(players);
  const closed = g.status === "reveal";
  const answers = q ? (d.prepare("SELECT player_id, choice, points FROM game_answers WHERE game_id = ? AND q_index = ?").all(id, g.q_index) as { player_id: number; choice: number; points: number }[]) : [];
  const gained = new Map(answers.map((a) => [a.player_id, a.points]));
  const view: GameView = {
    v: versionFor(g, host), title: g.title, status: g.status, code: g.code, index: g.q_index, total: qs.length, seconds: g.seconds,
    opensIn: Math.max(0, (g.opens_at ?? 0) - now), closesIn: Math.max(0, (g.closes_at ?? 0) - now),
    question: q && (g.status === "question" || closed) ? { prompt: q.prompt, options: q.options } : null,
    players: players.length,
    // During a question the table stays as it was, so nobody learns from it who was right.
    top: g.status === "question" ? [] : table.slice(0, 5).map((s) => ({ ...s, gained: closed ? (gained.get(s.id) ?? 0) : undefined })),
    reveal: closed && q ? { correct: q.correct, explanation: q.explanation, counts: q.options.map((_, i) => answers.filter((a) => a.choice === i).length) } : null,
    quizId: g.status === "done" && g.quiz_id && d.prepare("SELECT 1 FROM quizzes WHERE id = ? AND status = 'published'").get(g.quiz_id) ? g.quiz_id : null,
  };
  if (host) {
    const names = new Map((d.prepare("SELECT p.id, u.name FROM game_players p JOIN users u ON u.id = p.user_id WHERE p.game_id = ?").all(id) as { id: number; name: string }[]).map((r) => [r.id, r.name]));
    view.host = { answered: answers.length, players: table.map((s) => ({ ...s, real: names.get(s.id) })) };
  } else if (mine) {
    const a = answers.find((x) => x.player_id === mine.id);
    // During a question the place stays hidden too: it would give away who was right.
    const place = g.status === "question" ? 0 : (table.find((s) => s.id === mine.id)?.place ?? players.length);
    // Points show only once the question is closed.
    view.me = { id: mine.id, nickname: mine.nickname, score: g.status === "question" ? mine.score - (a?.points ?? 0) : mine.score, place, streak: closed || g.status === "done" ? mine.streak : 0, choice: a?.choice ?? null, points: closed ? (a?.points ?? 0) : 0, removed: mine.removed === 1 };
    if (g.status === "done") {
      const right = new Set((d.prepare("SELECT q_index FROM game_answers WHERE game_id = ? AND player_id = ? AND correct = 1").all(id, mine.id) as { q_index: number }[]).map((r) => r.q_index));
      view.review = qs.slice(0, g.q_index + 1).filter((_, i) => !right.has(i)).map((x) => ({ prompt: x.prompt, right: x.options[x.correct], explanation: x.explanation }));
    }
  }
  return view;
}

// ---------- The tutor ----------

const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ";
export function openGame(o: { courseId: number; classroomId: number | null; quizId: number; hostId: number; seconds: number }): number {
  const d = getDb();
  const quiz = d.prepare("SELECT title, status FROM quizzes WHERE id = ? AND course_id = ?").get(o.quizId, o.courseId) as { title: string } | undefined;
  if (!quiz) throw new Error("Choose a quiz");
  const qs = (d.prepare("SELECT id, prompt, options, correct, explanation FROM quiz_questions WHERE quiz_id = ? ORDER BY position, id").all(o.quizId) as (Omit<GameQuestion, "options"> & { options: string })[])
    .map((q) => ({ ...q, options: (JSON.parse(q.options) as string[]).slice(0, 6) }));
  if (!qs.length) throw new Error("This quiz has no questions yet");
  // One open game at a time for each tutor.
  for (const old of d.prepare("SELECT id FROM games WHERE host_id = ? AND status != 'done'").all(o.hostId) as { id: number }[]) endGame(old.id);
  let code = "";
  do code = Array.from({ length: 5 }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]).join("");
  while (d.prepare("SELECT 1 FROM games WHERE code = ? AND status != 'done'").get(code));
  const r = d.prepare("INSERT INTO games (course_id, classroom_id, quiz_id, title, questions, host_id, code, seconds) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
    .run(o.courseId, o.classroomId, o.quizId, quiz.title, JSON.stringify(qs), o.hostId, code, o.seconds);
  return Number(r.lastInsertRowid);
}

export function nextQuestion(id: number, from: number) {
  const g = tick(id);
  // `from` is the question on the tutor's screen: a double tap must not skip one.
  if (!g || g.q_index !== from || (g.status !== "lobby" && g.status !== "reveal")) return;
  const i = g.q_index + 1;
  if (i >= questionsOf(g).length) return endGame(id);
  const opens = Date.now() + READ_MS;
  change(id, "status = 'question', q_index = ?, opens_at = ?, closes_at = ?", i, opens, opens + g.seconds * 1000);
}
export function closeQuestion(id: number) {
  const g = getGame(id);
  if (g?.status !== "question") return;
  getDb().prepare("UPDATE games SET closes_at = ? WHERE id = ?").run(Date.now() - GRACE_MS - 1, id);
  tick(id);
}
export function endGame(id: number) {
  change(id, "status = 'done', ended_at = datetime('now')");
}
export function removePlayer(id: number, playerId: number) {
  getDb().prepare("UPDATE game_players SET removed = 1 WHERE id = ? AND game_id = ?").run(playerId, id);
  change(id, "title = title");
}

// ---------- The learner ----------

export function nicknameOf(userId: number): string {
  const d = getDb();
  const have = d.prepare("SELECT nickname FROM league_names WHERE user_id = ?").get(userId) as { nickname: string } | undefined;
  if (have) return have.nickname;
  const n = randomNickname();
  d.prepare("INSERT INTO league_names (user_id, nickname) VALUES (?, ?)").run(userId, n);
  return n;
}
export function newNickname(userId: number): string {
  const n = randomNickname();
  getDb().prepare("INSERT INTO league_names (user_id, nickname) VALUES (?, ?) ON CONFLICT (user_id) DO UPDATE SET nickname = excluded.nickname").run(userId, n);
  return n;
}

const OPEN = "g.status != 'done' AND g.created_at >= datetime('now', '-6 hours')";
/** Games this learner may join now: their course, and their classroom when the game is for one. */
export async function openGamesFor(user: Pick<User, "id" | "role">) {
  await connection();
  const ids = courseIdsFor(user);
  if (!ids.length) return [];
  return getDb().prepare(
    `SELECT g.id, g.title, g.code, u.name AS host FROM games g JOIN users u ON u.id = g.host_id
     WHERE ${OPEN} AND g.course_id IN (${ids.map(Number).join(",")})
       AND (g.classroom_id IS NULL OR EXISTS (SELECT 1 FROM classroom_members m WHERE m.classroom_id = g.classroom_id AND m.user_id = ?)) ORDER BY g.id DESC`,
  ).all(user.id) as { id: number; title: string; code: string; host: string }[];
}

export async function joinGame(user: Pick<User, "id" | "role">, id: number): Promise<boolean> {
  if (user.role !== "student") return false;
  const d = getDb();
  if (d.prepare("SELECT 1 FROM game_players WHERE game_id = ? AND user_id = ?").get(id, user.id)) return true;
  if (!(await openGamesFor(user)).some((g) => g.id === id)) return false;
  let name = nicknameOf(user.id);
  // Two learners never share a name in one game.
  const taken = new Set((d.prepare("SELECT nickname FROM game_players WHERE game_id = ?").all(id) as { nickname: string }[]).map((r) => r.nickname));
  for (let i = 2; taken.has(name); i++) name = `${nicknameOf(user.id)} ${i}`;
  d.prepare("INSERT OR IGNORE INTO game_players (game_id, user_id, nickname) VALUES (?, ?, ?)").run(id, user.id, name);
  bump(channel(id));
  return true;
}
export function swapName(userId: number, id: number) {
  const g = getGame(id);
  if (g?.status !== "lobby") return;
  const taken = new Set((getDb().prepare("SELECT nickname FROM game_players WHERE game_id = ? AND user_id != ?").all(id, userId) as { nickname: string }[]).map((r) => r.nickname));
  let name = newNickname(userId);
  for (let i = 0; taken.has(name) && i < 30; i++) name = newNickname(userId);
  getDb().prepare("UPDATE game_players SET nickname = ? WHERE game_id = ? AND user_id = ?").run(name, id, userId);
  change(id, "title = title");
}

/** One answer for each question, marked and timed by the server. */
export function answer(userId: number, id: number, index: number, choice: number): boolean {
  const g = tick(id);
  const now = Date.now();
  if (!g || g.status !== "question" || g.q_index !== index || now < (g.opens_at ?? 0) - 250) return false;
  const q = questionsOf(g)[index];
  if (!Number.isInteger(choice) || choice < 0 || choice >= q.options.length) return false;
  const d = getDb();
  const p = d.prepare("SELECT id, streak, removed FROM game_players WHERE game_id = ? AND user_id = ?").get(id, userId) as { id: number; streak: number; removed: number } | undefined;
  if (!p || p.removed) return false;
  const right = choice === q.correct;
  const streak = right ? p.streak + 1 : 0;
  const points = right ? gamePoints((g.closes_at ?? now) - now, g.seconds * 1000, streak) : 0;
  const r = d.prepare("INSERT OR IGNORE INTO game_answers (game_id, player_id, q_index, choice, correct, points, ms) VALUES (?, ?, ?, ?, ?, ?, ?)")
    .run(id, p.id, index, choice, right ? 1 : 0, points, Math.max(0, now - (g.opens_at ?? now)));
  if (Number(r.changes)) d.prepare("UPDATE game_players SET score = score + ?, streak = ? WHERE id = ?").run(points, streak, p.id);
  tick(id);
  bump(channel(id));
  return true;
}

// ---------- After the game ----------

export async function pastGames(courseIds: number[]) {
  await connection();
  if (!courseIds.length) return [];
  return getDb().prepare(
    `SELECT g.id, g.title, g.created_at, r.name AS classroom, (SELECT COUNT(*) FROM game_players p WHERE p.game_id = g.id AND p.removed = 0) AS players
     FROM games g LEFT JOIN classrooms r ON r.id = g.classroom_id WHERE g.course_id IN (${courseIds.map(Number).join(",")}) AND g.status = 'done' AND g.q_index >= 0 ORDER BY g.id DESC LIMIT 20`,
  ).all() as { id: number; title: string; created_at: string; classroom: string | null; players: number }[];
}

export function gameResults(id: number) {
  const g = getGame(id)!;
  const d = getDb();
  const asked = questionsOf(g).slice(0, g.q_index + 1);
  const rows = d.prepare(
    `SELECT p.id, u.name, p.nickname, p.score, (SELECT COUNT(*) FROM game_answers a WHERE a.player_id = p.id AND a.correct = 1) AS right
     FROM game_players p JOIN users u ON u.id = p.user_id WHERE p.game_id = ? AND p.removed = 0 ORDER BY p.score DESC, p.id`,
  ).all(id) as { id: number; name: string; nickname: string; score: number; right: number }[];
  const right = new Map((d.prepare("SELECT q_index, SUM(correct) AS n FROM game_answers WHERE game_id = ? GROUP BY q_index").all(id) as { q_index: number; n: number }[]).map((r) => [r.q_index, r.n]));
  return {
    rows: rows.map((r) => ({ ...r })), asked: asked.length,
    questions: asked.map((q, i) => ({ prompt: q.prompt, right: q.options[q.correct], pct: rows.length ? Math.round((100 * (right.get(i) ?? 0)) / rows.length) : 0 })).sort((a, b) => a.pct - b.pct),
  };
}

// ---------- The weekly league ----------

export type LeagueRow = { userId: number; name: string; nickname: string; points: number; place: number };

export async function leagueTable(classroomId: number): Promise<LeagueRow[]> {
  await connection();
  const d = getDb();
  const room = d.prepare("SELECT course_id FROM classrooms WHERE id = ?").get(classroomId) as { course_id: number } | undefined;
  if (!room) return [];
  const monday = mondayOf(localToday());
  const since = localToUtc(`${monday}T00:00`)!.toISOString().slice(0, 19).replace("T", " ");
  const people = d.prepare(
    `SELECT u.id, u.name FROM classroom_members m JOIN users u ON u.id = m.user_id JOIN enrolments e ON e.user_id = u.id AND e.course_id = ? AND e.status = 'active' WHERE m.classroom_id = ?`,
  ).all(room.course_id, classroomId) as { id: number; name: string }[];
  const n = (sql: string, ...v: (string | number)[]) => Number((d.prepare(sql).get(...v) as { n: number | null }).n ?? 0);
  const rows = people.map((p) => {
    const games = n("SELECT SUM(p.score) AS n FROM game_players p JOIN games g ON g.id = p.game_id WHERE p.user_id = ? AND p.removed = 0 AND g.course_id = ? AND g.created_at >= ?", p.id, room.course_id, since);
    const quiz = n(
      `SELECT SUM(a.score) AS n FROM quiz_attempts a JOIN quizzes z ON z.id = a.quiz_id WHERE a.user_id = ? AND z.course_id = ? AND a.created_at >= ?
         AND a.id = (SELECT MIN(b.id) FROM quiz_attempts b WHERE b.quiz_id = a.quiz_id AND b.user_id = a.user_id)`, p.id, room.course_id, since);
    const days = n("SELECT COUNT(*) AS n FROM study_days WHERE user_id = ? AND day >= ?", p.id, monday);
    const work = n("SELECT COUNT(*) AS n FROM assignment_done x JOIN assignments a ON a.id = x.assignment_id WHERE x.user_id = ? AND a.course_id = ? AND x.done_at >= ?", p.id, room.course_id, since);
    return { userId: p.id, name: p.name, nickname: nicknameOf(p.id), points: Math.round(games / 100) + quiz * 10 + days * 20 + work * 30, place: 0 };
  });
  rows.sort((a, b) => b.points - a.points || a.userId - b.userId);
  return rows.map((r) => ({ ...r, place: 1 + rows.filter((o) => o.points > r.points).length }));
}

export async function leaguesOf(userId: number) {
  await connection();
  return getDb().prepare(
    `SELECT r.id, r.name FROM classrooms r JOIN classroom_members m ON m.classroom_id = r.id JOIN enrolments e ON e.course_id = r.course_id AND e.user_id = m.user_id AND e.status = 'active'
     WHERE m.user_id = ? AND r.league = 1 AND r.status = 'active' ORDER BY r.name`,
  ).all(userId) as { id: number; name: string }[];
}
