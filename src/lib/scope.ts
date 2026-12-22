import "server-only";
import { getDb } from "./db";
import type { User } from "./auth";
import { familyOwner } from "./household";
import { isVisFrenchCoach, visFrenchOn } from "./vis-roster";

// Who can see which course.
// - Owner: every course.
// - Tutor: courses assigned to them, plus courses with no tutor assigned yet (never a family's home school course).
// - Student: courses they are actively enrolled in.

export function courseIdsFor(user: Pick<User, "id" | "role">): number[] {
  // Parents see their children's work through the family view only, never a course directly.
  if (user.role === "parent") return [];
  const d = getDb();
  const rows =
    user.role === "owner"
      ? d.prepare("SELECT id FROM courses ORDER BY id").all()
      : user.role === "tutor"
        ? d.prepare("SELECT id FROM courses WHERE (tutor_id = ? OR (tutor_id IS NULL AND family_id IS NULL)) AND status = 'active' ORDER BY id").all(user.id)
        : d.prepare("SELECT course_id AS id FROM enrolments WHERE user_id = ? AND status = 'active' ORDER BY course_id").all(user.id);
  return (rows as { id: number }[]).map((r) => r.id);
}

export type CourseRef =
  | { courseId: number }
  | { topicId: number }
  | { questionId: number }
  | { submissionId: number }
  | { paperId: number }
  | { recordingId: number }
  | { instalmentId: number }
  | { importId: number }
  | { classroomId: number }
  | { materialId: number }
  | { sessionId: number }
  | { quizId: number }
  | { postId: number }
  | { cardId: number }
  | { assignmentId: number }
  | { scanId: number }
  | { userId: number };

/** The course a record belongs to (for a student user: any of their courses). */
function courseIdsOf(ref: CourseRef): number[] {
  const d = getDb();
  const one = (sql: string, id: number) => {
    const r = d.prepare(sql).get(id) as { id: number | null } | undefined;
    return r?.id != null ? [r.id] : [];
  };
  if ("courseId" in ref) return [ref.courseId];
  if ("topicId" in ref) return one("SELECT course_id AS id FROM topics WHERE id = ?", ref.topicId);
  if ("questionId" in ref) return one("SELECT t.course_id AS id FROM questions q JOIN topics t ON t.id = q.topic_id WHERE q.id = ?", ref.questionId);
  if ("submissionId" in ref)
    return one(
      "SELECT t.course_id AS id FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id WHERE s.id = ?",
      ref.submissionId,
    );
  if ("paperId" in ref) return one("SELECT course_id AS id FROM mock_papers WHERE id = ?", ref.paperId);
  if ("recordingId" in ref) return one("SELECT t.course_id AS id FROM recordings r JOIN topics t ON t.id = r.topic_id WHERE r.id = ?", ref.recordingId);
  if ("instalmentId" in ref)
    return one("SELECT e.course_id AS id FROM instalments i JOIN enrolments e ON e.id = i.enrolment_id WHERE i.id = ?", ref.instalmentId);
  if ("importId" in ref) return one("SELECT course_id AS id FROM imports WHERE id = ?", ref.importId);
  if ("classroomId" in ref) return one("SELECT course_id AS id FROM classrooms WHERE id = ?", ref.classroomId);
  if ("materialId" in ref) return one("SELECT course_id AS id FROM materials WHERE id = ?", ref.materialId);
  if ("sessionId" in ref) return one("SELECT r.course_id AS id FROM class_sessions s JOIN classrooms r ON r.id = s.classroom_id WHERE s.id = ?", ref.sessionId);
  if ("quizId" in ref) return one("SELECT course_id AS id FROM quizzes WHERE id = ?", ref.quizId);
  if ("postId" in ref) return one("SELECT course_id AS id FROM board_posts WHERE id = ?", ref.postId);
  if ("cardId" in ref) return one("SELECT course_id AS id FROM flashcards WHERE id = ?", ref.cardId);
  if ("assignmentId" in ref) return one("SELECT course_id AS id FROM assignments WHERE id = ?", ref.assignmentId);
  if ("scanId" in ref) return one("SELECT course_id AS id FROM scans WHERE id = ?", ref.scanId);
  return (d.prepare("SELECT course_id AS id FROM enrolments WHERE user_id = ?").all(ref.userId) as { id: number }[]).map((r) => r.id);
}

export function canAccess(user: Pick<User, "id" | "role">, ref: CourseRef): boolean {
  if (user.role === "owner") return true;
  const mine = new Set(courseIdsFor(user));
  return courseIdsOf(ref).some((id) => mine.has(id));
}

/** Throw unless this user may act on the record. Use in server actions after requireUser. */
export function assertAccess(user: Pick<User, "id" | "role">, ref: CourseRef): void {
  if (!canAccess(user, ref)) throw new Error("Not found");
}

/**
 * Whether a student may open a material: published, in one of their active courses,
 * and either for the whole course or for a classroom they are in. Staff use canAccess.
 */
export function studentCanOpenMaterial(userId: number, materialId: number): boolean {
  const row = getDb()
    .prepare(
      `SELECT 1 FROM materials m
       JOIN enrolments e ON e.course_id = m.course_id AND e.user_id = ? AND e.status = 'active'
       WHERE m.id = ? AND m.status = 'published'
         AND (m.classroom_id IS NULL OR EXISTS (SELECT 1 FROM classroom_members cm WHERE cm.classroom_id = m.classroom_id AND cm.user_id = ?))`,
    )
    .get(userId, materialId, userId);
  return Boolean(row);
}

/**
 * Whether a student may see a noticeboard post: in one of their active courses, and
 * either for the whole course or for a classroom they are in. Staff use canAccess.
 */
export function studentCanSeePost(userId: number, postId: number): boolean {
  const row = getDb()
    .prepare(
      `SELECT 1 FROM board_posts p
       JOIN enrolments e ON e.course_id = p.course_id AND e.user_id = ? AND e.status = 'active'
       WHERE p.id = ? AND (p.classroom_id IS NULL OR EXISTS (SELECT 1 FROM classroom_members cm WHERE cm.classroom_id = p.classroom_id AND cm.user_id = ?))`,
    )
    .get(userId, postId, userId);
  return Boolean(row);
}

// ---------- Family view ----------

/** The learners a parent is linked to. */
export function childrenOf(parentId: number): { id: number; name: string }[] {
  return getDb()
    .prepare("SELECT u.id, u.name FROM family_links f JOIN users u ON u.id = f.student_id AND u.role = 'student' WHERE f.parent_id = ? ORDER BY u.name")
    .all(parentId) as { id: number; name: string }[];
}

/** Whether this parent is linked to this learner. */
export function isParentOf(parentId: number, studentId: number): boolean {
  return Boolean(getDb().prepare("SELECT 1 FROM family_links WHERE parent_id = ? AND student_id = ?").get(parentId, studentId));
}

/** Parents linked to a learner. */
export function parentsOf(studentId: number): number[] {
  return (getDb().prepare("SELECT parent_id AS id FROM family_links WHERE student_id = ?").all(studentId) as { id: number }[]).map((r) => r.id);
}

/**
 * Who may read and write a learner's private conversation with the tutor of a course:
 * the learner (actively enrolled), their linked parents, and staff of the course.
 */
export function canUseConversation(user: Pick<User, "id" | "role">, courseId: number, studentId: number): boolean {
  const enrolled = Boolean(
    getDb().prepare("SELECT 1 FROM enrolments e JOIN users u ON u.id = e.user_id AND u.role = 'student' WHERE e.user_id = ? AND e.course_id = ? AND e.status = 'active'").get(studentId, courseId),
  );
  if (!enrolled) return false;
  if (user.role === "student") return user.id === studentId;
  if (user.role === "parent") return isParentOf(user.id, studentId);
  return canAccess(user, { courseId });
}

/**
 * Whether this user may open a scan. A learner: their own scans, and scans a tutor
 * made for them, in a course they are active in. Staff: scans in their courses that
 * the learner shared, and scans they made themselves. A learner's private scan stays
 * private, even from the owner.
 */
export function canSeeScan(user: Pick<User, "id" | "role">, scanId: number): boolean {
  const s = getDb().prepare("SELECT course_id, student_id, created_by, shared FROM scans WHERE id = ?").get(scanId) as
    | { course_id: number; student_id: number; created_by: number; shared: number }
    | undefined;
  if (!s) return false;
  if (user.role === "student") {
    return s.student_id === user.id && (s.created_by === user.id || s.shared === 1) && courseIdsFor(user).includes(s.course_id);
  }
  if (!(s.shared === 1 || s.created_by === user.id)) return false;
  return user.role === "owner" || courseIdsFor(user).includes(s.course_id);
}

// ---------- Home schooling ----------

/** The home school child accounts this parent made and runs. */
export function managedChildren(parentId: number): { id: number; name: string; birth_date: string | null; email: string }[] {
  return getDb()
    .prepare("SELECT id, name, birth_date, email FROM users WHERE managed_by = ? AND role = 'student' ORDER BY name")
    .all(familyOwner(parentId)) as { id: number; name: string; birth_date: string | null; email: string }[];
}

/** Whether this course is a home school course run by this parent. */
export function isFamilyCourse(parentId: number, courseId: number): boolean {
  return Boolean(getDb().prepare("SELECT 1 FROM courses WHERE id = ? AND family_id = ?").get(courseId, familyOwner(parentId)));
}

/** Whether a parent may act as the teacher on this submission (their own home school course). */
export function parentTeachesSubmission(parentId: number, submissionId: number): boolean {
  return Boolean(
    getDb()
      .prepare(
        `SELECT 1 FROM submissions s JOIN questions q ON q.id = s.question_id JOIN topics t ON t.id = q.topic_id
         JOIN courses c ON c.id = t.course_id
         JOIN family_links f ON f.parent_id = c.family_id AND f.student_id = s.user_id
         WHERE s.id = ? AND c.family_id = ?`,
      )
      .get(submissionId, familyOwner(parentId)),
  );
}

// ---------- VIS French calls ----------

/** Who may see the VIS French calls list: the owner, and the tutor accounts named in VIS_FRENCH_COACH_EMAIL. */
export function canSeeVisFrench(user: Pick<User, "email" | "role">): boolean {
  if (!visFrenchOn()) return false;
  return user.role === "owner" || (user.role === "tutor" && isVisFrenchCoach(user.email));
}
