// Wording for the scanner: learners and tutors photograph notes and written work,
// clean the pages up, share them with each other and ask for feedback.
// Kept as data so a French version can follow. No mention of automation in UI text.

export type ScanKind = "work" | "notes";

export const SCAN_KINDS: Record<ScanKind, { label: string; learnerHint: string }> = {
  work: { label: "Written work", learnerHint: "An answer, essay, exercise or past-paper attempt you wrote by hand." },
  notes: { label: "Notes", learnerHint: "Your own notes or summaries, so your tutor can check them." },
};

export const SCAN_FILTERS = {
  clean: { label: "Clean page", hint: "Whitens the paper and removes shadows" },
  bw: { label: "Black and white", hint: "Sharpest text, smallest file" },
  colour: { label: "Original colour", hint: "Keeps highlighter and diagrams" },
} as const;
export type ScanFilter = keyof typeof SCAN_FILTERS;

/** What the learner sees for each feedback state. */
export const SCAN_FEEDBACK: Record<string, { learner: string; tutor: string; cls: string }> = {
  none: { learner: "No feedback asked", tutor: "No feedback asked", cls: "bg-ink-50 text-ink-600 border border-ink-200" },
  requested: { learner: "With your tutor", tutor: "Feedback asked", cls: "bg-amber-100 text-amber-800" },
  drafted: { learner: "With your tutor", tutor: "Draft ready to check", cls: "bg-sky-100 text-sky-800" },
  released: { learner: "Feedback ready", tutor: "Feedback sent", cls: "bg-emerald-100 text-emerald-800" },
};

export const SCANNER_TEXT = {
  title: "Scanner",
  intro: "Photograph pages with your phone or computer camera. The page edges are found for you, and each page is straightened, cleaned up and saved as one PDF. Tap a page to adjust it.",
  camera: "Open camera",
  pick: "Choose photos",
  capture: "Capture page",
  done: "Done",
  noCamera: "The camera could not be opened here. Use “Choose photos” instead; on a phone it lets you take a photo.",
  holdSteady: "Fit the page inside the frame and hold steady.",
  cropHelp: "Drag the four corners onto the corners of the page.",
  maxPages: (n: number) => `Up to ${n} pages per scan.`,
  learnerShare: "Share with my tutor",
  learnerShareHint: "Your tutor can see it and write back. Leave this off to keep the scan to yourself.",
  askFeedback: "Ask my tutor for feedback",
  askFeedbackHint: (topic: string) => `Pick the ${topic} it is about. Your tutor checks the feedback before you see it.`,
  limit: (n: number) => `You have asked for feedback on ${n} scans in the last 24 hours, which is the limit. Try again tomorrow, or share the scan without asking for feedback.`,
};

export const SCAN_MESSAGES = {
  shared: (name: string, title: string) => ({ title: `${name} shared a scan`, body: `“${title}” is ready to look at.` }),
  feedbackAsked: (name: string, title: string) => ({ title: `${name} asked for feedback`, body: `Feedback asked on the scan “${title}”.` }),
  sentToLearner: (title: string) => ({ title: "Your tutor sent you a scan", body: `Open “${title}” in the scanner.` }),
  feedbackReleased: (title: string) => ({ title: "Your tutor has sent feedback", body: `Feedback on your scan “${title}” is ready.` }),
};
