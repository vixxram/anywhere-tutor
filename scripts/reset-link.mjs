// Make a one-time password reset link for any account (e.g. the tutor's own),
// run on the server: node scripts/reset-link.mjs someone@example.com
// Uses the same database as the app (DATA_DIR / DATABASE_PATH).
import { createHash, randomBytes } from "node:crypto";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const email = (process.argv[2] ?? "").trim().toLowerCase();
if (!email) {
  console.error("Usage: node scripts/reset-link.mjs <email>");
  process.exit(1);
}
const dataDir = process.env.DATA_DIR || path.join(process.cwd(), "data");
const db = new DatabaseSync(process.env.DATABASE_PATH || path.join(dataDir, "app.db"));
const user = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
if (!user) {
  console.error(`No account for ${email}`);
  process.exit(1);
}
const token = randomBytes(32).toString("base64url");
const expires = new Date(Date.now() + 24 * 3600_000).toISOString();
db.prepare("UPDATE password_resets SET used_at = datetime('now') WHERE user_id = ? AND used_at IS NULL").run(user.id);
db.prepare("INSERT INTO password_resets (user_id, token_hash, expires_at) VALUES (?, ?, ?)").run(
  user.id,
  createHash("sha256").update(token).digest("hex"),
  expires,
);
const base = (process.env.APP_URL || "http://localhost:3000").replace(/\/$/, "");
console.log(`${base}/reset-password/${token}\n(valid once, for 24 hours)`);
