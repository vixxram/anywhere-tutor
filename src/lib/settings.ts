import "server-only";
import { getDb } from "./db";

/** One of the owner's app settings, or null when it was never set. */
export function getSetting(key: string): string | null {
  return (getDb().prepare("SELECT value FROM app_settings WHERE key = ?").get(key) as { value: string } | undefined)?.value ?? null;
}

export function setSetting(key: string, value: string) {
  getDb()
    .prepare("INSERT INTO app_settings (key, value) VALUES (?, ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')")
    .run(key, value);
}
