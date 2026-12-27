import "server-only";
import { generateVAPIDKeys, sendNotification } from "web-push";
import { getDb } from "./db";
import { getSetting, setSetting } from "./settings";
import { publicSiteUrl } from "./url";

// Alerts on phones and computers (web push). The keys are made once and kept in the database;
// no outside account is needed. A message is encrypted for the one device it goes to.

function keys() {
  const saved = getSetting("push_keys");
  if (saved) return JSON.parse(saved) as { publicKey: string; privateKey: string };
  const made = generateVAPIDKeys();
  setSetting("push_keys", JSON.stringify(made));
  return made;
}
export const pushPublicKey = () => keys().publicKey;

/** Only the push services of the browsers, so a made-up address cannot make the server call elsewhere. */
export function isPushService(endpoint: string): boolean {
  try {
    const u = new URL(endpoint);
    return u.protocol === "https:" && !u.port && /(^|\.)(fcm\.googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com)$/.test(u.hostname);
  } catch {
    return false;
  }
}

const DEVICES = 10;
export function savePushDevice(userId: number, s: { endpoint: string; p256dh: string; auth: string; device: string }) {
  const d = getDb();
  d.prepare(
    `INSERT INTO push_subscriptions (user_id, endpoint, p256dh, auth, device) VALUES (?, ?, ?, ?, ?)
     ON CONFLICT (endpoint) DO UPDATE SET user_id = excluded.user_id, p256dh = excluded.p256dh, auth = excluded.auth, device = excluded.device, created_at = datetime('now')`,
  ).run(userId, s.endpoint, s.p256dh, s.auth, s.device);
  d.prepare("DELETE FROM push_subscriptions WHERE user_id = ? AND id NOT IN (SELECT id FROM push_subscriptions WHERE user_id = ? ORDER BY id DESC LIMIT ?)").run(userId, userId, DEVICES);
}
export const removePushDevice = (userId: number, endpoint: string) => getDb().prepare("DELETE FROM push_subscriptions WHERE user_id = ? AND endpoint = ?").run(userId, endpoint);
export const hasPushDevice = (userId: number, endpoint: string) => Boolean(getDb().prepare("SELECT 1 FROM push_subscriptions WHERE user_id = ? AND endpoint = ?").get(userId, endpoint));
export const pushDeviceCount = () => (getDb().prepare("SELECT COUNT(*) AS n FROM push_subscriptions").get() as { n: number }).n;

type Alert = { title: string; body: string; url: string | null; tag?: string };
type Device = { id: number; endpoint: string; p256dh: string; auth: string };

/** Send one alert to a person's devices. Returns how many took it. Devices that are gone are forgotten. */
export async function sendPush(userId: number, a: Alert, endpoint?: string): Promise<number> {
  const d = getDb();
  const devices = (d.prepare("SELECT id, endpoint, p256dh, auth FROM push_subscriptions WHERE user_id = ?").all(userId) as Device[]).filter((x) => !endpoint || x.endpoint === endpoint);
  const details = { subject: publicSiteUrl().origin.replace(/^http:/, "https:"), ...keys() };
  const sent = await Promise.all(devices.map(async (x) => {
    try {
      await sendNotification({ endpoint: x.endpoint, keys: { p256dh: x.p256dh, auth: x.auth } }, JSON.stringify({ ...a, title: a.title.slice(0, 120), body: a.body.slice(0, 400) }), { vapidDetails: details, TTL: 86400, timeout: 10_000, urgency: "high" });
      return true;
    } catch (e) {
      const status = (e as { statusCode?: number }).statusCode;
      if (status === 404 || status === 410) d.prepare("DELETE FROM push_subscriptions WHERE id = ?").run(x.id);
      else console.error("Push failed", x.id, status ?? e);
      return false;
    }
  }));
  return sent.filter(Boolean).length;
}

/** Ten at night to six in the morning in Mauritius: alerts wait. */
const quiet = (now: Date) => {
  const h = Number(new Intl.DateTimeFormat("en-GB", { timeZone: "Indian/Mauritius", hour: "2-digit", hourCycle: "h23" }).format(now));
  return h >= 22 || h < 6;
};

let busy = false;
/** Send new reminders as alerts. Those over a day old, or already read, are not sent. */
export async function deliverPush(now = new Date()) {
  if (busy) return;
  busy = true;
  try {
    const d = getDb();
    const set = d.prepare("UPDATE notifications SET push_status = ? WHERE id = ?");
    // The host can run two copies of the app for a while: only the one that takes a reminder sends it.
    const take = d.prepare("UPDATE notifications SET push_status = 'sending' WHERE id = ? AND push_status IS NULL");
    d.prepare(
      `UPDATE notifications SET push_status = 'off' WHERE push_status IS NULL
         AND (read_at IS NOT NULL OR created_at < datetime('now', '-1 day') OR user_id NOT IN (SELECT user_id FROM push_subscriptions))`,
    ).run();
    if (quiet(now)) return;
    const rows = d.prepare("SELECT id, user_id, title, body, url FROM notifications WHERE push_status IS NULL ORDER BY id LIMIT 100").all() as { id: number; user_id: number; title: string; body: string; url: string | null }[];
    for (let i = 0; i < rows.length; i += 10) {
      const mine = rows.slice(i, i + 10).filter((n) => take.run(n.id).changes);
      await Promise.all(mine.map(async (n) => set.run((await sendPush(n.user_id, { title: n.title, body: n.body, url: n.url, tag: `n${n.id}` })) ? "sent" : "failed", n.id)));
    }
  } finally {
    busy = false;
  }
}
