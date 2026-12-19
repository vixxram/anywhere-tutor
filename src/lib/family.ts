import "server-only";
import { getDb } from "./db";
import { notify } from "./notify";
import { FAMILY_MESSAGES } from "@/content/family";

/** The learner whose family code this is, or null. */
export function studentForFamilyCode(code: string): number | null {
  const row = getDb()
    .prepare("SELECT id FROM users WHERE family_code = ? COLLATE NOCASE AND role = 'student'")
    .get(code.trim()) as { id: number } | undefined;
  return row?.id ?? null;
}

/**
 * Link a parent to the learner with this family code and tell the learner, so a link
 * they did not expect is noticed. Returns the learner's id, or null for a wrong code.
 */
export function linkParentToCode(parentId: number, parentName: string, code: string): number | null {
  const studentId = studentForFamilyCode(code);
  if (!studentId) return null;
  const r = getDb().prepare("INSERT OR IGNORE INTO family_links (parent_id, student_id) VALUES (?, ?)").run(parentId, studentId);
  if (r.changes) notify([studentId], { kind: "family", ...FAMILY_MESSAGES.parentLinked(parentName), url: "/student/family" });
  return studentId;
}

// ---------- Partner in a home school ----------

/** The home school owner whose partner code this is, or null. */
export function ownerForPartnerCode(code: string): number | null {
  const row = getDb().prepare("SELECT owner_id FROM partner_codes WHERE code = ? COLLATE NOCASE").get(code.trim()) as { owner_id: number } | undefined;
  return row?.owner_id ?? null;
}

export type JoinResult = "joined" | "bad_code" | "own_school" | "already";

/**
 * A parent joins the home school whose partner code this is: they then run the same
 * children, subjects and answers to check. The code works once. A parent who already
 * runs a home school of their own, or already shares one, cannot join another.
 */
export function joinHomeSchool(partnerId: number, partnerName: string, code: string): JoinResult {
  const d = getDb();
  const ownerId = ownerForPartnerCode(code);
  if (!ownerId || ownerId === partnerId) return "bad_code";
  if (d.prepare("SELECT 1 FROM family_partners WHERE partner_id = ? OR owner_id = ?").get(partnerId, partnerId)) return "already";
  if (d.prepare("SELECT 1 FROM users WHERE managed_by = ?").get(partnerId)) return "own_school";
  if (d.prepare("SELECT 1 FROM family_partners WHERE partner_id = ?").get(ownerId)) return "bad_code";
  d.exec("BEGIN");
  try {
    d.prepare("INSERT INTO family_partners (partner_id, owner_id) VALUES (?, ?)").run(partnerId, ownerId);
    d.prepare("DELETE FROM partner_codes WHERE owner_id = ?").run(ownerId);
    const kids = d.prepare("SELECT id FROM users WHERE managed_by = ? AND role = 'student'").all(ownerId) as { id: number }[];
    for (const k of kids) d.prepare("INSERT OR IGNORE INTO family_links (parent_id, student_id) VALUES (?, ?)").run(partnerId, k.id);
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
  notify([ownerId], { kind: "family", ...FAMILY_MESSAGES.partnerJoined(partnerName), url: "/parent/school" });
  return "joined";
}

/** The owner removes a partner, who then no longer sees the home school children. */
export function removePartner(ownerId: number, partnerId: number) {
  const d = getDb();
  if (!d.prepare("SELECT 1 FROM family_partners WHERE owner_id = ? AND partner_id = ?").get(ownerId, partnerId)) return;
  d.exec("BEGIN");
  try {
    d.prepare("DELETE FROM family_links WHERE parent_id = ? AND student_id IN (SELECT id FROM users WHERE managed_by = ?)").run(partnerId, ownerId);
    d.prepare("DELETE FROM family_partners WHERE owner_id = ? AND partner_id = ?").run(ownerId, partnerId);
    d.exec("COMMIT");
  } catch (e) {
    d.exec("ROLLBACK");
    throw e;
  }
}

/** The owner's current partner code, if one is waiting to be used. */
export function partnerCodeOf(ownerId: number): string | null {
  const row = getDb().prepare("SELECT code FROM partner_codes WHERE owner_id = ?").get(ownerId) as { code: string } | undefined;
  return row?.code ?? null;
}
