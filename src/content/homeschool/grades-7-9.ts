import type { HsStage } from "./types";

// A stage of the Mauritian school system and the subjects it offers. The lessons of each
// grade live in lessons/, one file per grade and subject, following year-plans.ts.

export const lowerSecondary: HsStage = {
  id: "lower-secondary",
  name: "Lower secondary",
  ages: "12–15",
  grades: [
    7,
    8,
    9
  ],
  milestone: "National Certificate of Education (NCE) at the end of Grade 9",
  intro: "The first three years of secondary school: algebra and geometry, confident writing in English and French, the building blocks of science, and how the Earth and our economy work.",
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
