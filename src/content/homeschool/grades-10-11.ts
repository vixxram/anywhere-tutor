import type { HsStage } from "./types";

// A stage of the Mauritian school system and the subjects it offers. The lessons of each
// grade live in lessons/, one file per grade and subject, following year-plans.ts.

export const upperSecondary: HsStage = {
  id: "upper-secondary",
  name: "School Certificate (O Level)",
  ages: "15–17",
  grades: [
    10,
    11
  ],
  milestone: "School Certificate (Cambridge O Level) at the end of Grade 11",
  intro: "Two years towards the School Certificate: exam-level mathematics, the three sciences studied separately, and English and French writing for the Cambridge papers.",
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
      id: "physics"
    },
    {
      id: "chemistry"
    },
    {
      id: "biology"
    }
  ]
};
