// The Activity Hour: one printed hour for every school day of the 24 unit weeks.
// 12 units a grade, 10 days a unit, 120 days a grade, Pre-primary 1 to Grade 8.
import type { Lang, Pic } from "../types";

export const HOUR_LEVELS = 10;
export const HOUR_DAYS = 10;
export const isHourLevel = (n: number) => Number.isInteger(n) && n >= 0 && n < HOUR_LEVELS;

/**
 * The two-week theme of a unit, as written in the content files. Lists are joined with "|".
 * A "!" at the start of a step or a need means that an adult does or watches it.
 */
export type Theme = {
  t: string;
  /** One picture for the theme. */
  i: string;
  /** Day 1. Title, text, then questions "Question|answer". */
  fact: [string, string, ...string[]];
  /** Day 2. Title, things needed, steps, what happens and why, record table "col|col" with rows after ";" ("a|b;row|row"). */
  lab: Lab;
  /** Day 3. Title, names of the piles, cards "picture word=pile number" joined with ",". */
  sort: [string, string, string];
  /** Day 5. Title, things needed, steps, printable template ("name:options", see templates.tsx). */
  make: [string, string, string, string];
  /** Day 6. Title, then the steps in the right order. */
  order: [string, string];
  /** Day 7. Title, what to do, columns, rows (an empty row is a line to fill in). */
  out: [string, string, string, string];
  /** Day 9. Like day 2. */
  lab2: Lab;
  /** Day 10. Title, what to do, the boxes of the page. */
  show: [string, string, string];
  /** Maths in real life. Grade 1 up: title, story, price list or facts "a=b" joined with "|", questions "Question|answer". Pre-primary: title, things needed, steps. */
  life: [string, string, string, ...string[]];
  /** Writing: the task, and ways to start. */
  we: [string, string];
  wf: [string, string];
};
export type Lab = [string, string, string, string, string];

export type Part = "today" | "maths" | "english" | "french" | "discover";
/** One question on paper. */
export type Item = { p?: string; text: string; pic?: Pic; options?: string[]; a: string; tiles?: string[] };
export type Table = { cols: string[]; rows: string[][] };

export type PuzzleBody =
  | { k: "maze"; w: number; h: number; /** Open walls to the right and down, by cell. */ right: boolean[]; down: boolean[]; from: string; to: string; way: number[] }
  | { k: "sudoku"; size: number; bw: number; bh: number; items: { given: number[]; answer: number[] }[] }
  | { k: "pixels"; w: number; /** Colour number of each cell. */ cells: number[]; labels: string[]; key: string[] }
  | { k: "mirror"; w: number; cells: number[] }
  | { k: "spy"; icons: { e: string; x: number; y: number; r: number; s: number }[]; find: { e: string; n: number }[] }
  | { k: "dots"; pts: [number, number][]; labels: string[]; name: string }
  | { k: "robot"; w: number; h: number; start: [number, number]; blocks: [number, number][]; goal: [number, number]; from: string; to: string; way: string }
  | { k: "nonogram"; w: number; rows: string[]; cols: string[]; cells: number[] }
  | { k: "coords"; size: number; pts: [number, number][][]; name: string }
  | { k: "cipher"; shift: number; coded: string; plain: string }
  | { k: "pyramids"; items: { given: (number | null)[]; full: number[] }[] }
  | { k: "magic"; items: { given: (number | null)[]; full: number[]; sum: number }[] };

export type PreBody =
  | { k: "numbers"; rows: { n: number; e: string }[] }
  | { k: "howmany"; rows: { e: string; n: number; options: number[] }[] }
  | { k: "colourn"; rows: { e: string; n: number; of: number }[] }
  | { k: "frames"; nums: number[] }
  | { k: "groupline"; left: { e: string; n: number }[]; right: number[] }
  | { k: "odd"; rows: string[][] }
  | { k: "pattern"; rows: { seen: string[]; next: string[] }[] }
  | { k: "sizes"; ask: string; rows: { e: string; big: boolean }[] }
  | { k: "more"; ask: string; rows: { e: string; a: number; b: number }[] }
  | { k: "shapes"; shapes: string[] }
  | { k: "steps"; w: number; /** 0 is water. */ cells: number[]; last: number; start: number; /** The count starts over at 1. */ again: boolean }
  | { k: "gapsn"; rows: (number | null)[][] }
  | { k: "sum"; op: "+" | "-"; rows: { e: string; a: number; b: number }[] }
  | { k: "numcards"; nums: number[]; e: string }
  | { k: "long"; ask: string; rows: { e: string; len: number[] }[] }
  | { k: "coins"; rows: number[][] };

export type Body =
  | { k: "today" }
  | { k: "learn"; rule: string; example: Item | null; items: Item[]; big: boolean }
  | { k: "items"; items: Item[] }
  | { k: "code"; riddle: string; items: (Item & { letter: string })[]; slots: ({ n: string } | null)[] }
  | { k: "board"; squares: Item[]; cols: number }
  | { k: "detective"; items: { text: string }[] }
  | { k: "lines"; left: Item[]; right: string[]; lang: Lang }
  | { k: "memory"; pairs: [Item, string][]; lang: Lang }
  | { k: "trail"; boxes: { answer: string; q: Item; letter: string }[]; len: number }
  | { k: "life"; story: string; facts: [string, string][]; qs: string[]; steps: string[] }
  | { k: "words"; words: { w: string; m: string }[]; mixed: string[]; lang: Lang; draw: boolean }
  | { k: "gaps"; rule: string; items: { s: string; options: string[] }[]; own: string; lang: Lang }
  | { k: "story"; title: string; text: string; qs: { q: string; options: string[] }[]; think: string; lang: Lang; draw: boolean }
  | { k: "wordplay"; grid: string[][] | null; words: string[]; jumbles: string[][]; lang: Lang }
  | { k: "letters"; rows: { c: string; words: { w: string; e: string }[] }[]; lang: Lang }
  | { k: "write"; task: string; starters: string[]; bank: string[]; check: string[]; lines: number; draw: boolean; lang: Lang }
  | { k: "fact"; title: string; text: string; qs: string[]; draw: boolean; icon: string }
  | { k: "lab"; needs: string[]; steps: string[]; table: Table; think: string }
  | { k: "sort"; piles: string[]; cards: string[]; cut: boolean }
  | { k: "make"; needs: string[]; steps: string[]; icon: string }
  | { k: "template"; name: string; args: string[] }
  | { k: "order"; steps: string[]; icon: string }
  | { k: "out"; task: string; table: Table; icon: string }
  | { k: "show"; task: string; boxes: string[]; icon: string }
  | PuzzleBody
  | PreBody;

export type HourPage = { part: Part; mins: number; title: string; how: string; /** Cut out of the page: print on one side. */ cut?: boolean; body: Body; answers: string[] };
export type HourDay = {
  level: number; unit: number; /** 1 to 10 in the unit. */ day: number; /** 1 to 120 in the year. */ n: number;
  theme: string; icon: string; title: string; pages: HourPage[];
  needs: string[]; adult: boolean;
  plan: { part: Part | "warm" | "end"; mins: number; title: string; how: string }[];
  warm: { text: string; items: Item[]; answers: string[] };
  /** Words of the other language, for a minute on the side. */
  say: { lang: Lang; words: string[] };
  tip: string;
};
