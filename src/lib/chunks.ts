import "server-only";
import fs from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { DATA_DIR, getDb } from "./db";
import { sniffType } from "./uploads";

// Large files (videos, voice recordings) arrive in pieces of a few MB, so a dropped
// connection never loses the whole upload.

const PARTS = path.join(DATA_DIR, "uploads", "parts");
export const PIECE = 4 * 1024 * 1024;

type Upload = { id: string; user_id: number; purpose: string; size: number; received: number };
const file = (id: string) => path.join(PARTS, id);

export function startUpload(userId: number, purpose: string, size: number): string {
  const d = getDb();
  // Half-finished uploads are kept for a day.
  for (const o of d.prepare("SELECT id FROM uploads WHERE created_at < datetime('now', '-1 day')").all() as { id: string }[]) {
    fs.rmSync(file(o.id), { force: true });
    d.prepare("DELETE FROM uploads WHERE id = ?").run(o.id);
  }
  const open = (d.prepare("SELECT COUNT(*) AS n FROM uploads WHERE user_id = ?").get(userId) as { n: number }).n;
  if (open >= 20) throw new Error("Too many unfinished uploads. Please try again tomorrow.");
  const id = randomUUID();
  fs.mkdirSync(PARTS, { recursive: true });
  fs.writeFileSync(file(id), "");
  d.prepare("INSERT INTO uploads (id, user_id, purpose, size) VALUES (?, ?, ?, ?)").run(id, userId, purpose, size);
  return id;
}

export const uploadOf = (userId: number, id: string) => getDb().prepare("SELECT * FROM uploads WHERE id = ? AND user_id = ?").get(id, userId) as Upload | undefined;

/** Adds one piece. Answers how much has arrived, so the browser knows where to carry on. */
export function addPiece(u: Upload, at: number, bytes: Buffer): number {
  if (at !== u.received || bytes.length === 0 || bytes.length > PIECE || at + bytes.length > u.size) return u.received;
  const fd = fs.openSync(file(u.id), "r+");
  try {
    fs.writeSync(fd, bytes, 0, bytes.length, at);
  } finally {
    fs.closeSync(fd);
  }
  getDb().prepare("UPDATE uploads SET received = ? WHERE id = ? AND received = ?").run(at + bytes.length, u.id, at);
  return at + bytes.length;
}

/** Moves a finished upload to its place and answers its real type. */
export function takeUpload(userId: number, id: string, purpose: string, dir: string, allowed: string[]): { stored: string; mime: string; size: number } {
  const u = uploadOf(userId, id);
  if (!u || u.purpose !== purpose || u.received !== u.size) throw new Error("The upload is not finished. Please try again.");
  const head = Buffer.alloc(32);
  const fd = fs.openSync(file(id), "r");
  fs.readSync(fd, head, 0, 32, 0);
  fs.closeSync(fd);
  let mime = sniffType(head, "");
  // The same container is used for sound alone.
  if (purpose === "speech" && mime === "video/webm") mime = "audio/webm";
  if (purpose === "speech" && mime === "video/mp4") mime = "audio/mp4";
  if (!mime || !allowed.includes(mime)) throw new Error("This kind of file isn't supported.");
  fs.mkdirSync(dir, { recursive: true });
  const stored = path.join(dir, randomUUID());
  fs.renameSync(file(id), stored);
  getDb().prepare("DELETE FROM uploads WHERE id = ?").run(id);
  return { stored, mime, size: u.size };
}
