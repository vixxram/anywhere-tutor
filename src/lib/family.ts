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
