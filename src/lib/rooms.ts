import "server-only";
import { connection } from "next/server";
import { getDb } from "./db";
import { bump } from "./live";
import { canAccess } from "./scope";
import { learnersOf, notify } from "./notify";
import type { User } from "./auth";
import { FEATURE_MESSAGES } from "@/content/feature-messages";
import { BACKGROUNDS, BOARD, MAX_CALL, MAX_PAGES, type Mark, type RoomEvent, type RoomNews, type RoomState } from "@/content/room";

// The live classroom of one class ("s<session id>") or one booked lesson ("b<booking id>").
// Everything that happens is a numbered event; screens ask for what came after the last one they have.

export type Room = {
  key: string; title: string; courseId: number | null; classroomId: number | null; sessionId: number | null; bookingId: number | null;
  startsAt: string; minutes: number; meetingUrl: string | null; cancelled: boolean; tutorId: number | null; learnerId: number | null;
};

export function getRoom(key: string): Room | null {
  const m = /^([sb])(\d{1,12})$/.exec(key);
  if (!m) return null;
  const d = getDb();
  const id = Number(m[2]);
  if (m[1] === "s") {
    const s = d.prepare("SELECT s.*, r.name, r.course_id, r.meeting_url FROM class_sessions s JOIN classrooms r ON r.id = s.classroom_id WHERE s.id = ?").get(id) as
      | { classroom_id: number; starts_at: string; duration_minutes: number; title: string; cancelled: number; name: string; course_id: number; meeting_url: string | null } | undefined;
    return s ? { key, title: s.title ? `${s.name}: ${s.title}` : s.name, courseId: s.course_id, classroomId: s.classroom_id, sessionId: id, bookingId: null, startsAt: s.starts_at, minutes: s.duration_minutes, meetingUrl: s.meeting_url, cancelled: s.cancelled === 1, tutorId: null, learnerId: null } : null;
  }
  const b = d.prepare("SELECT b.*, t.name AS tutor, u.name AS learner FROM bookings b JOIN users t ON t.id = b.tutor_id LEFT JOIN users u ON u.id = b.student_id WHERE b.id = ?").get(id) as
    | { tutor_id: number; student_id: number | null; course_id: number | null; status: string; starts_at: string; minutes: number; tutor: string; learner: string | null; guest_name: string | null } | undefined;
  return b ? { key, title: `${b.tutor} · ${b.learner ?? b.guest_name ?? ""}`, courseId: b.course_id, classroomId: null, sessionId: null, bookingId: id, startsAt: b.starts_at, minutes: b.minutes, meetingUrl: null, cancelled: !["confirmed", "done"].includes(b.status), tutorId: b.tutor_id, learnerId: b.student_id } : null;
}

export function roleIn(user: Pick<User, "id" | "role">, r: Room): "tutor" | "learner" | null {
  if (r.bookingId) return user.id === r.tutorId || user.role === "owner" ? "tutor" : user.id === r.learnerId ? "learner" : null;
  if (user.role === "tutor" || user.role === "owner") return canAccess(user, { sessionId: r.sessionId! }) ? "tutor" : null;
  if (user.role !== "student") return null;
  return getDb().prepare("SELECT 1 FROM classroom_members m JOIN enrolments e ON e.user_id = m.user_id AND e.course_id = ? AND e.status = 'active' WHERE m.classroom_id = ? AND m.user_id = ?").get(r.courseId, r.classroomId, user.id) ? "learner" : null;
}

type LiveRoom = { topic_id: number | null; learners_draw: number; page: number; open: number; notes: string };
export const liveRow = (key: string) => getDb().prepare("SELECT * FROM live_rooms WHERE key = ?").get(key) as LiveRoom | undefined;

/** The tutor is here: the room opens (again) and the learners hear about it once. */
export async function openRoom(r: Room) {
  await connection();
  const before = liveRow(r.key);
  if (before?.open) return;
  getDb().prepare("INSERT INTO live_rooms (key) VALUES (?) ON CONFLICT (key) DO UPDATE SET open = 1").run(r.key);
  const who = r.bookingId ? (r.learnerId ? [r.learnerId] : []) : learnersOf(r.courseId!, r.classroomId);
  if (!before) notify(who, { kind: "class", ...FEATURE_MESSAGES.roomOpen(r.title), url: `/live/${r.key}`, key: `room:${r.key}` });
  bump(`room:${r.key}`);
}

export function markPresent(r: Room, userId: number) {
  if (!r.sessionId) return;
  const start = Date.parse(r.startsAt), now = Date.now();
  if (now < start - 15 * 60_000 || now > start + r.minutes * 60_000) return;
  getDb().prepare("INSERT OR IGNORE INTO attendance (session_id, user_id, status, source) VALUES (?, ?, ?, 'joined')").run(r.sessionId, userId, now > start + 10 * 60_000 ? "late" : "present");
}

// ---------- People ----------

const HERE_MS = 40_000; // a screen asks at least every 20 seconds
type PersonRow = { user_id: number; name: string; role: string; peer: string; hand: number; in_call: number };
const here = (key: string) => getDb().prepare("SELECT p.user_id, p.peer, p.hand, p.in_call, u.name, u.role FROM room_people p JOIN users u ON u.id = p.user_id WHERE p.room = ? AND p.seen_at > ? ORDER BY u.role = 'student', u.name").all(key, Date.now() - HERE_MS) as PersonRow[];

export function seen(key: string, userId: number, peer: string) {
  getDb().prepare(
    `INSERT INTO room_people (room, user_id, peer, seen_at) VALUES (?, ?, ?, ?)
     ON CONFLICT (room, user_id) DO UPDATE SET seen_at = excluded.seen_at, hand = CASE WHEN peer = excluded.peer THEN hand ELSE 0 END, in_call = CASE WHEN peer = excluded.peer THEN in_call ELSE 0 END, peer = excluded.peer`,
  ).run(key, userId, peer, Date.now());
}
export function leave(key: string, userId: number, peer: string) {
  getDb().prepare("DELETE FROM room_people WHERE room = ? AND user_id = ? AND peer = ?").run(key, userId, peer);
  bump(`room:${key}`);
}

export function stateOf(key: string): RoomState {
  const row = liveRow(key);
  const pages = (getDb().prepare("SELECT MAX(json_extract(data, '$.page')) AS n FROM room_events WHERE room = ? AND kind IN ('mark','back')").get(key) as { n: number | null }).n ?? 0;
  return {
    people: here(key).map((p) => ({ id: p.user_id, name: p.role === "student" ? p.name.split(" ")[0] : p.name, tutor: p.role !== "student", peer: p.peer, hand: p.hand === 1, call: p.in_call === 1 })),
    page: row?.page ?? 0, pages: Math.max(pages, row?.page ?? 0) + 1, draw: row?.learners_draw === 1, open: row?.open === 1,
  };
}
export const stateKey = (s: RoomState) => `${s.page}.${s.pages}.${+s.draw}.${+s.open}.${s.people.map((p) => `${p.peer}${+p.hand}${+p.call}`).join("-")}`;

/** Votes go to the tutor and the voter; connection messages only to the person they are for. */
const MINE = "(to_user IS NULL OR to_user = :me) AND (kind != 'vote' OR user_id = :me OR :tutor = 1)";
export const lastEvent = (key: string, me: number, tutor: boolean) => (getDb().prepare(`SELECT MAX(id) AS n FROM room_events WHERE room = :key AND ${MINE}`).get({ key, me, tutor: tutor ? 1 : 0 }) as { n: number | null }).n ?? 0;

export function newsFor(key: string, me: number, tutor: boolean, after: number, peer: string): RoomNews {
  const rows = getDb().prepare(`SELECT id, user_id, kind, data FROM room_events WHERE room = :key AND id > :after AND ${MINE} ORDER BY id LIMIT 3000`).all({ key, after, me, tutor: tutor ? 1 : 0 }) as { id: number; user_id: number; kind: string; data: string }[];
  const state = stateOf(key);
  const events = rows.map((r) => ({ id: r.id, by: r.user_id, kind: r.kind, data: JSON.parse(r.data) }) as RoomEvent)
    // Connection messages meant for an earlier visit are of no use now.
    .filter((e) => e.kind !== "signal" || e.data.to === peer);
  return { events, last: rows.at(-1)?.id ?? after, state, v: stateKey(state) };
}

// ---------- Doing things ----------

function add(key: string, by: number, kind: string, data: unknown, to: number | null = null) {
  getDb().prepare("INSERT INTO room_events (room, user_id, kind, data, to_user) VALUES (?, ?, ?, ?, ?)").run(key, by, kind, JSON.stringify(data), to);
  bump(`room:${key}`);
}
const num = (v: unknown, lo: number, hi: number) => (Number.isFinite(Number(v)) ? Math.min(hi, Math.max(lo, Number(v))) : lo);
const KINDS = ["pen", "marker", "line", "arrow", "rect", "circle", "text", "image"];

function cleanMark(v: unknown, tutor: boolean): Mark | null {
  const m = v as Mark;
  if (!m || typeof m.id !== "string" || !/^[\w-]{3,40}$/.test(m.id) || !KINDS.includes(m.t) || !Array.isArray(m.p) || m.p.length < 2 || m.p.length > 4000) return null;
  const image = m.t === "image";
  if (image && (!tutor || typeof m.s !== "string" || m.s.length > 700_000 || !/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(m.s))) return null;
  if (m.t === "text" && (typeof m.s !== "string" || !m.s.trim())) return null;
  return {
    id: m.id, page: Math.round(num(m.page, 0, MAX_PAGES - 1)), t: m.t, p: m.p.map((n, i) => Math.round(num(n, -50, (i % 2 ? BOARD.h : BOARD.w) + 50))),
    c: /^#[0-9a-f]{6}$/i.test(m.c ?? "") ? m.c : "#111827", w: num(m.w, 1, 60), ...(image ? { s: m.s } : m.t === "text" ? { s: m.s!.slice(0, 500) } : {}),
  };
}

export type Doing = { do?: string; peer?: string } & Record<string, unknown>;

/** One thing done in the room. Learners draw only when the tutor allows it. */
export function act(r: Room, user: Pick<User, "id">, tutor: boolean, b: Doing): boolean {
  const d = getDb();
  const key = r.key;
  const row = liveRow(key);
  if (!row?.open) return false;
  const draws = tutor || row.learners_draw === 1;
  const update = (set: string, v: number) => { d.prepare(`UPDATE live_rooms SET ${set} = ? WHERE key = ?`).run(v, key); bump(`room:${key}`); };
  const mine = (set: string, v: number, id = user.id) => { d.prepare(`UPDATE room_people SET ${set} = ? WHERE room = ? AND user_id = ?`).run(v, key, id); bump(`room:${key}`); };
  // A stuck or unkind device cannot flood the room.
  const lately = (d.prepare("SELECT COUNT(*) AS n FROM room_events WHERE room = ? AND user_id = ? AND kind != 'signal' AND created_at >= datetime('now', '-10 seconds')").get(key, user.id) as { n: number }).n;
  if (lately > 120) return false;
  switch (b.do) {
    case "mark": {
      const m = draws ? cleanMark(b.mark, tutor) : null;
      if (!m) return false;
      add(key, user.id, "mark", m);
      return true;
    }
    case "erase": {
      if (!draws || !Array.isArray(b.ids)) return false;
      let ids = b.ids.filter((x): x is string => typeof x === "string").slice(0, 200);
      // A learner rubs out only their own marks.
      if (!tutor) ids = ids.filter((x) => d.prepare("SELECT 1 FROM room_events WHERE room = ? AND kind = 'mark' AND user_id = ? AND json_extract(data, '$.id') = ?").get(key, user.id, x));
      if (ids.length) add(key, user.id, "erase", { ids });
      return true;
    }
    case "chat": {
      const text = String(b.text ?? "").trim().slice(0, 1000);
      if (text) add(key, user.id, "chat", { text });
      return Boolean(text);
    }
    case "hand": mine("hand", b.on ? 1 : 0); return true;
    case "call": {
      if (b.on && here(key).filter((p) => p.in_call && p.user_id !== user.id).length >= MAX_CALL) return false;
      mine("in_call", b.on ? 1 : 0);
      return true;
    }
    case "signal": {
      const to = Number(b.user);
      if (!Number.isInteger(to) || JSON.stringify(b.data ?? null).length > 60_000 || !here(key).some((p) => p.user_id === to)) return false;
      d.prepare("DELETE FROM room_events WHERE room = ? AND kind = 'signal' AND created_at < datetime('now', '-2 minutes')").run(key);
      add(key, user.id, "signal", b.data, to);
      return true;
    }
    case "vote": {
      const p = d.prepare("SELECT data FROM room_events WHERE id = ? AND room = ? AND kind = 'poll'").get(Number(b.poll), key) as { data: string } | undefined;
      const closed = d.prepare("SELECT 1 FROM room_events WHERE room = ? AND kind = 'endpoll' AND json_extract(data, '$.poll') = ?").get(key, Number(b.poll));
      const choice = Number(b.choice);
      if (tutor || !p || closed || !Number.isInteger(choice) || choice < 0 || choice >= JSON.parse(p.data).options.length) return false;
      add(key, user.id, "vote", { poll: Number(b.poll), choice });
      return true;
    }
  }
  if (!tutor) return false;
  switch (b.do) {
    case "page": update("page", Math.round(num(b.page, 0, MAX_PAGES - 1))); return true;
    case "draw": update("learners_draw", b.on ? 1 : 0); return true;
    case "clear": add(key, user.id, "clear", { page: Math.round(num(b.page, 0, MAX_PAGES - 1)) }); return true;
    case "back": {
      const bg = BACKGROUNDS.find((x) => x.id === b.bg)?.id;
      if (bg) add(key, user.id, "back", { page: Math.round(num(b.page, 0, MAX_PAGES - 1)), bg });
      return Boolean(bg);
    }
    case "lower": mine("hand", 0, Number(b.user)); return true;
    case "unchat": add(key, user.id, "unchat", { id: Number(b.id) }); return true;
    case "poll": {
      const options = Array.isArray(b.options) ? b.options.map((o) => String(o).slice(0, 80)).filter(Boolean).slice(0, 6) : [];
      if (options.length < 2) return false;
      add(key, user.id, "poll", { q: String(b.q ?? "").trim().slice(0, 300), options });
      return true;
    }
    case "endpoll": {
      const id = Number(b.poll);
      const p = d.prepare("SELECT data FROM room_events WHERE id = ? AND room = ? AND kind = 'poll'").get(id, key) as { data: string } | undefined;
      if (!p) return false;
      const votes = d.prepare("SELECT user_id, json_extract(data, '$.choice') AS c FROM room_events WHERE room = ? AND kind = 'vote' AND json_extract(data, '$.poll') = ? ORDER BY id").all(key, id) as { user_id: number; c: number }[];
      const latest = new Map(votes.map((v) => [v.user_id, v.c]));
      add(key, user.id, "endpoll", { poll: id, counts: (JSON.parse(p.data).options as string[]).map((_, i) => [...latest.values()].filter((c) => c === i).length) });
      return true;
    }
  }
  return false;
}

export function closeRoom(key: string) {
  const d = getDb();
  d.prepare("UPDATE live_rooms SET open = 0 WHERE key = ?").run(key);
  d.prepare("DELETE FROM room_events WHERE room = ? AND kind = 'signal'").run(key);
  d.prepare("DELETE FROM room_people WHERE room = ?").run(key);
  bump(`room:${key}`);
}

/** The words of the class for a draft of the notes: typed text on the board and the tutor's own chat. Never learners' messages. */
export function classWords(r: Room): string {
  const rows = getDb().prepare("SELECT e.kind, e.data FROM room_events e JOIN users u ON u.id = e.user_id WHERE e.room = ? AND u.role != 'student' AND (e.kind IN ('chat','poll') OR (e.kind = 'mark' AND json_extract(e.data, '$.t') = 'text')) ORDER BY e.id").all(r.key) as { kind: string; data: string }[];
  return rows.map((x) => { const v = JSON.parse(x.data); return x.kind === "chat" ? `Tutor wrote in chat: ${v.text}` : x.kind === "poll" ? `Poll: ${v.q} (${v.options.join(" / ")})` : `On the board: ${v.s}`; }).join("\n").slice(0, 30_000);
}

/** Relay from Cloudflare: its passwords last a day at most, so a new one is asked for every 12 hours. */
let relay: { servers: RTCIceServer[]; until: number } | null = null;
async function cloudflareRelay(): Promise<RTCIceServer[]> {
  const id = process.env.CLOUDFLARE_TURN_KEY_ID, token = process.env.CLOUDFLARE_TURN_API_TOKEN;
  if (!id || !token) return [];
  if (relay && relay.until > Date.now()) return relay.servers;
  try {
    const res = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${encodeURIComponent(id)}/credentials/generate-ice-servers`, {
      method: "POST", headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" }, body: JSON.stringify({ ttl: 86400 }), signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) throw new Error(`Status ${res.status}`);
    const { iceServers } = (await res.json()) as { iceServers: RTCIceServer[] };
    relay = { servers: iceServers, until: Date.now() + 12 * 3600_000 };
    return iceServers;
  } catch (e) {
    // The class still opens; only people on strict networks are affected.
    console.error("Call relay not available", e);
    return [];
  }
}

/** Voice and video go straight between the people in the room; a relay helps those on strict networks. */
export async function iceServers(): Promise<RTCIceServer[]> {
  const list: RTCIceServer[] = [{ urls: ["stun:stun.cloudflare.com:3478", "stun:stun.l.google.com:19302"] }, ...(await cloudflareRelay())];
  if (process.env.TURN_URLS) list.push({ urls: process.env.TURN_URLS.split(",").map((s) => s.trim()), username: process.env.TURN_USERNAME, credential: process.env.TURN_CREDENTIAL });
  return list;
}
