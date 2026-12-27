export type OfflineAsk = { ref: string; seed: number | null; q: string; show?: string; passage?: { title: string; text: string }; options: string[]; right: string; why: string };
/** One lesson as the server sends it. */
export type Bundle = {
  key: string;
  /** Heading it is listed under, e.g. "ACCA lessons". */
  group: string;
  /** Paper, course or grade and subject. */
  place: string;
  title: string;
  url: string;
  notes: { title: string; md: string }[];
  asks: OfflineAsk[];
  /** The tutor's quiz the questions belong to, if they do. */
  quiz: number | null;
  cards: { id: number; front: string; back: string }[];
  audio: { src: string; seconds: number } | null;
  lang: "en" | "fr";
};
/** The same lesson as kept on the device: text already turned into HTML, so the offline page needs no library. */
export type SavedLesson = Omit<Bundle, "notes" | "cards" | "audio"> & {
  id: string;
  user: number;
  learner: string;
  notes: { title: string; html: string }[];
  cards: { id: number; front: string; back: string }[];
  audio: Blob | null;
  bytes: number;
  savedAt: number;
};
