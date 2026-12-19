import type { HsStage } from "./types";

// A stage of the Mauritian school system and the subjects it offers. The lessons of each
// grade live in lessons/, one file per grade and subject, following year-plans.ts.

export const hsc: HsStage = {
  id: "hsc",
  name: "Higher School Certificate (A Level)",
  ages: "17–19",
  grades: [
    12,
    13
  ],
  milestone: "Higher School Certificate (Cambridge AS and A Level) at the end of Grade 13",
  intro: "The two HSC years: calculus and series, A Level physics, chemistry and biology, and the essay and reasoning skills of General Paper.",
  subjects: [
    {
      id: "maths"
    },
    {
      id: "physics"
    },
    {
      id: "chemistry"
    },
    {
      id: "biology"
    },
    {
      id: "english"
    }
  ]
};
