import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDb } from "./db";
import { LEGAL_VERSIONS, type LegalDoc } from "@/content/legal";
import { familyOwner } from "./household";

export type Role = "student" | "tutor" | "owner" | "parent";
export interface User {
  id: number;
  email: string;
  name: string;
  role: Role;
}

const COOKIE = "at_session";
const SESSION_DAYS = 30;

const sha256 = (s: string) => createHash("sha256").update(s).digest("hex");

export async function createSession(userId: number) {
  const token = randomBytes(32).toString("base64url");
  const expires = new Date(Date.now() + SESSION_DAYS * 864e5);
  getDb()
    .prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)")
    .run(sha256(token), userId, expires.toISOString());
  (await cookies()).set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires,
  });
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) getDb().prepare("DELETE FROM sessions WHERE token_hash = ?").run(sha256(token));
  jar.delete(COOKIE);
  // Signing out while learning together ends the parent's session on this device too.
  const parentToken = jar.get(PARENT_COOKIE)?.value;
  if (parentToken) getDb().prepare("DELETE FROM sessions WHERE token_hash = ?").run(sha256(parentToken));
  jar.delete(PARENT_COOKIE);
}

// ---------- Learning together (home schooling) ----------
// A parent opens their child's account on their own device. The parent's session is
// kept aside in a second cookie; coming back to it needs the parent's password, so a
// child left alone cannot reach the parent's account.

const PARENT_COOKIE = "at_parent";

function sessionUser(token: string): User | null {
  return (
    (getDb()
      .prepare(
        `SELECT u.id, u.email, u.name, u.role FROM sessions s JOIN users u ON u.id = s.user_id
         WHERE s.token_hash = ? AND s.expires_at > ?`,
      )
      .get(sha256(token), new Date().toISOString()) as User | undefined) ?? null
  );
}

/** Switch this device from the parent's account to a child's they run. */
export async function startLearningTogether(parentId: number, childId: number) {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  const managed = getDb().prepare("SELECT 1 FROM users WHERE id = ? AND managed_by = ? AND role = 'student'").get(childId, familyOwner(parentId));
  if (!token || !managed || sessionUser(token)?.id !== parentId) throw new Error("Not found");
  jar.set(PARENT_COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: SESSION_DAYS * 86400 });
  await createSession(childId);
}

/** The parent learning together with the signed-in child, if any. */
export async function supervisingParent(): Promise<User | null> {
  const token = (await cookies()).get(PARENT_COOKIE)?.value;
  const parent = token ? sessionUser(token) : null;
  return parent?.role === "parent" ? parent : null;
}

/** Back to the parent's own account. Returns false if the password is wrong. */
export async function endLearningTogether(checkPassword: (hash: string) => boolean): Promise<boolean> {
  const jar = await cookies();
  const parentToken = jar.get(PARENT_COOKIE)?.value;
  const parent = parentToken ? sessionUser(parentToken) : null;
  if (!parentToken || !parent) return false;
  const row = getDb().prepare("SELECT password_hash FROM users WHERE id = ?").get(parent.id) as { password_hash: string };
  if (!checkPassword(row.password_hash)) return false;
  const childToken = jar.get(COOKIE)?.value;
  if (childToken) getDb().prepare("DELETE FROM sessions WHERE token_hash = ?").run(sha256(childToken));
  const expires = new Date(Date.now() + SESSION_DAYS * 864e5);
  jar.set(COOKIE, parentToken, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", expires });
  jar.delete(PARENT_COOKIE);
  return true;
}

/** The signed-in user, or null. Reading cookies makes the route dynamic. */
export async function currentUser(): Promise<User | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const row = getDb()
    .prepare(
      `SELECT u.id, u.email, u.name, u.role FROM sessions s JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = ? AND s.expires_at > ?`,
    )
    .get(sha256(token), new Date().toISOString()) as User | undefined;
  return row ?? null;
}

export function homeFor(role: Role): string {
  return role === "owner" ? "/owner" : role === "tutor" ? "/tutor" : role === "parent" ? "/parent" : "/student";
}

/**
 * Use at the top of every protected page and every server action.
 * The owner may also use the tutor area (for every course).
 */
export async function requireUser(role?: Role): Promise<User> {
  const user = await currentUser();
  if (!user) redirect("/login");
  if (missingConsents(user.id).length > 0) redirect("/consent");
  const allowed = !role || user.role === role || (role === "tutor" && user.role === "owner");
  if (!allowed) redirect(homeFor(user.role));
  return user;
}

/** Documents whose current version this user has not accepted. */
export function missingConsents(userId: number): LegalDoc[] {
  const accepted = getDb()
    .prepare("SELECT document, version FROM consents WHERE user_id = ?")
    .all(userId) as { document: LegalDoc; version: string }[];
  return (Object.keys(LEGAL_VERSIONS) as LegalDoc[]).filter(
    (doc) => !accepted.some((a) => a.document === doc && a.version === LEGAL_VERSIONS[doc]),
  );
}

export function recordConsents(userId: number, docs: LegalDoc[]) {
  const ins = getDb().prepare("INSERT INTO consents (user_id, document, version) VALUES (?, ?, ?)");
  for (const d of docs) ins.run(userId, d, LEGAL_VERSIONS[d]);
}
