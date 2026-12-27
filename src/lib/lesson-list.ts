import "server-only";
import { EXAM_GRADE, lessonsFor, syllabusOptions } from "@/content/homeschool/index";
import { SUBJECTS } from "@/content/homeschool";
import { unitsOf } from "@/content/acca";
import { isAccaPaper, PAPERS } from "@/content/acca/info";

/** Every ready-made lesson with the key its shared videos carry, for the owner's picker. */
export function readyMadeLessons(): { group: string; items: { key: string; title: string }[] }[] {
  return [
    ...syllabusOptions().map((o) => ({
      group: `${o.grade === EXAM_GRADE ? "" : `Grade ${o.grade} `}${SUBJECTS[o.subject].name}`,
      items: lessonsFor(o.grade, o.subject).map(({ lesson }) => ({ key: `hs:${o.subject}:${o.grade}:${lesson.id}`, title: lesson.title })),
    })),
    ...PAPERS.map((p) => ({ group: isAccaPaper(p.id) ? `ACCA ${p.code}` : p.code, items: unitsOf(p.id).map((u) => ({ key: `acca:${p.id}:${u.id}`, title: u.title })) })),
  ];
}
