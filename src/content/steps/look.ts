// Names and colours of the Prof Lakaz subjects. Safe to use in the browser.
import type { StepsSubject } from "./types";

export const STEPS_NAMES: Record<StepsSubject, string> = { maths: "Maths", english: "English", french: "French", abacus: "Abacus" };
export const STEPS_LOOK: Record<StepsSubject, { emoji: string; gradient: string; tint: string; text: string; ring: string; solid: string }> = {
  maths: { emoji: "🔢", gradient: "from-sky-500 to-blue-600", tint: "bg-sky-50", text: "text-sky-800", ring: "ring-sky-200", solid: "bg-sky-600" },
  english: { emoji: "📖", gradient: "from-violet-500 to-fuchsia-600", tint: "bg-violet-50", text: "text-violet-800", ring: "ring-violet-200", solid: "bg-violet-600" },
  french: { emoji: "🥐", gradient: "from-rose-500 to-orange-500", tint: "bg-rose-50", text: "text-rose-800", ring: "ring-rose-200", solid: "bg-rose-600" },
  abacus: { emoji: "🧮", gradient: "from-emerald-500 to-teal-600", tint: "bg-emerald-50", text: "text-emerald-800", ring: "ring-emerald-200", solid: "bg-emerald-600" },
};
