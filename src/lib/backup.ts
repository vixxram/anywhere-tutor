import "server-only";
import fs from "node:fs";
import path from "node:path";
import { DATA_DIR, getDb } from "./db";

// Daily snapshots of the SQLite database, kept next to it in DATA_DIR/backups.
// VACUUM INTO writes a consistent copy while the app keeps running.

export const BACKUP_DIR = path.join(DATA_DIR, "backups");
const KEEP = Number(process.env.BACKUP_KEEP_DAYS) || 14;
const DAY_MS = 24 * 60 * 60 * 1000;

function backups(): string[] {
  if (!fs.existsSync(BACKUP_DIR)) return [];
  return fs
    .readdirSync(BACKUP_DIR)
    .filter((f) => /^app-\d{4}-\d{2}-\d{2}\.db$/.test(f))
    .sort();
}

export function lastBackupAt(): Date | null {
  const latest = backups().at(-1);
  return latest ? fs.statSync(path.join(BACKUP_DIR, latest)).mtime : null;
}

export function backupNow(): string {
  fs.mkdirSync(BACKUP_DIR, { recursive: true });
  const file = path.join(BACKUP_DIR, `app-${new Date().toISOString().slice(0, 10)}.db`);
  fs.rmSync(file, { force: true }); // VACUUM INTO refuses to overwrite
  getDb().prepare("VACUUM INTO ?").run(file);
  for (const old of backups().slice(0, -KEEP)) fs.rmSync(path.join(BACKUP_DIR, old), { force: true });
  return file;
}

/** Back up if the newest snapshot is a day old, then check every hour. */
export function startBackupSchedule() {
  const check = () => {
    try {
      const last = lastBackupAt();
      if (!last || Date.now() - last.getTime() >= DAY_MS) console.log(`Database backup written: ${backupNow()}`);
    } catch (err) {
      console.error("Database backup failed:", err);
    }
  };
  check();
  setInterval(check, 60 * 60 * 1000).unref();
}
