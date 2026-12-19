import type { HsStage } from "./types";

// A stage of the Mauritian school system and the subjects it offers. The lessons of each
// grade live in lessons/, one file per grade and subject, following year-plans.ts.

export const upperPrimary: HsStage = {
  id: "upper-primary",
  name: "Upper primary",
  ages: "11–12",
  grades: [
    6
  ],
  milestone: "Primary School Achievement Certificate (PSAC) at the end of Grade 6",
  intro: "The last year of primary school: secure number skills, clear reading and writing in English and French, and the first steps in science and the history and geography of Mauritius.",
  subjects: [
    {
      id: "maths"
    },
    {
      id: "english"
    },
    {
      id: "french"
    },
    {
      id: "science"
    },
    {
      id: "history_geo"
    }
  ]
};
