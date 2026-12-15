// Change an account's role, run on the server: node scripts/set-role.mjs someone@example.com owner
// Roles: owner (runs the business), tutor, student. Uses the app's database (DATA_DIR / DATABASE_PATH).
// The app must have started once since the owner role was added, so the database allows it.
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const [email, role] = [(process.argv[2] ?? "").trim().toLowerCase(), process.argv[3]];
if (!email || !["owner", "tutor", "student"].includes(role)) {
  console.error("Usage: node scripts/set-role.mjs <email> <owner|tutor|student>");
  process.exit(1);
}
const dataDir = process.env.DATA_DIR || path.join(process.cwd(), "data");
const db = new DatabaseSync(process.env.DATABASE_PATH || path.join(dataDir, "app.db"));
const r = db.prepare("UPDATE users SET role = ? WHERE email = ?").run(role, email);
console.log(r.changes ? `${email} is now ${role}` : `No account for ${email}`);
